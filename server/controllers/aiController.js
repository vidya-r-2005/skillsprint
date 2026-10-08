const mongoose = require("mongoose");
const Goal = require("../models/Goal");
const Roadmap = require("../models/Roadmap");
const Milestone = require("../models/Milestone");
const Task = require("../models/Task");
const Resource = require("../models/Resource");
const {
  generateRoadmapContent,
  generateQuizContent,
  generateSuggestedResourcesContent,
  summarizeNoteContent,
  generateFlashcardsContent,
} = require("../services/aiService");

const validateGeneratedContent = (content, durationDays) => {
  if (
    !content ||
    !content.roadmap ||
    typeof content.roadmap.title !== "string" ||
    !content.roadmap.title.trim() ||
    !Array.isArray(content.milestones) ||
    content.milestones.length < 1 ||
    !Array.isArray(content.tasks) ||
    content.tasks.length < 1
  ) {
    throw new Error("AI returned a learning plan with an invalid structure.");
  }

  const maximumWeek = Math.max(1, Math.ceil(durationDays / 7));
  const milestoneTitles = new Set();
  const milestones = [];

  content.milestones.forEach((milestone, idx) => {
    if (!milestone || typeof milestone.title !== "string" || !milestone.title.trim()) {
      return;
    }

    const title = milestone.title.trim();
    const normalizedTitle = title.toLowerCase();
    if (milestoneTitles.has(normalizedTitle)) {
      return;
    }
    milestoneTitles.add(normalizedTitle);

    let weekNum = Number(milestone.weekNumber);
    if (!Number.isInteger(weekNum) || weekNum < 1 || weekNum > maximumWeek) {
      weekNum = Math.min(
        maximumWeek,
        Math.max(1, Math.ceil(((idx + 1) / content.milestones.length) * maximumWeek))
      );
    }

    milestones.push({
      title,
      description: typeof milestone.description === "string" ? milestone.description.trim() : "",
      weekNumber: weekNum,
    });
  });

  if (milestones.length === 0) {
    throw new Error("AI returned an empty milestone list.");
  }

  const taskTitles = new Set();
  const rawTasks = [];

  content.tasks.forEach((task, idx) => {
    if (!task || typeof task.title !== "string" || !task.title.trim()) {
      return;
    }

    const title = task.title.trim();
    const normalizedTitle = title.toLowerCase();
    if (taskTitles.has(normalizedTitle)) {
      return;
    }
    taskTitles.add(normalizedTitle);

    let priority = "Medium";
    if (task.priority && ["High", "Medium", "Low"].includes(task.priority)) {
      priority = task.priority;
    } else if (typeof task.priority === "string") {
      const lowerP = task.priority.toLowerCase();
      if (lowerP.includes("high")) priority = "High";
      else if (lowerP.includes("low")) priority = "Low";
    }

    let dayNum = Number(task.dayNumber);
    if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > durationDays) {
      dayNum = Math.min(
        durationDays,
        Math.max(1, Math.round(((idx + 1) / content.tasks.length) * durationDays))
      );
    }

    rawTasks.push({
      title,
      description: typeof task.description === "string" ? task.description.trim() : "",
      priority,
      dayNumber: dayNum,
    });
  });

  if (rawTasks.length === 0) {
    throw new Error("AI returned an empty task list.");
  }

  rawTasks.sort((a, b) => a.dayNumber - b.dayNumber);

  const rawResources = Array.isArray(content.resources) ? content.resources : [];
  const resources = rawResources
    .filter((r) => r && typeof r.title === "string" && r.title.trim())
    .map((r) => ({
      title: r.title.trim(),
      description: typeof r.description === "string" ? r.description.trim() : "",
      url: typeof r.url === "string" && r.url.startsWith("http") ? r.url.trim() : `https://google.com/search?q=${encodeURIComponent(r.title)}`,
      type: ["Article", "Video", "Course", "Documentation", "Book", "Practice", "Other"].includes(r.type)
        ? r.type
        : "Article",
    }));

  return {
    roadmap: {
      title: content.roadmap.title.trim(),
      description:
        typeof content.roadmap.description === "string"
          ? content.roadmap.description.trim()
          : "",
    },
    milestones,
    tasks: rawTasks,
    resources,
  };
};

const activeGenerations = new Set();

const generateRoadmap = async (req, res) => {
  const { goalId } = req.body;

  if (!goalId || !mongoose.Types.ObjectId.isValid(goalId)) {
    return res.status(400).json({
      success: false,
      message: "A valid goalId is required.",
    });
  }

  const lockKey = `${req.user.id}:${goalId}`;
  if (activeGenerations.has(lockKey)) {
    return res.status(409).json({
      success: false,
      message: "AI roadmap generation is already in progress for this goal.",
    });
  }

  activeGenerations.add(lockKey);

  let createdRoadmapId;
  let milestoneIds = [];
  let taskIds = [];
  let resourceIds = [];

  try {
    const goal = await Goal.findOne({
      _id: goalId,
      userId: req.user.id,
    });

    if (!goal) {
      activeGenerations.delete(lockKey);
      return res.status(404).json({
        success: false,
        message: "Goal not found.",
      });
    }

    const existingRoadmap = await Roadmap.exists({
      goalId,
      userId: req.user.id,
    });

    if (existingRoadmap) {
      activeGenerations.delete(lockKey);
      return res.status(409).json({
        success: false,
        message: "A roadmap already exists for this goal.",
      });
    }

    const now = new Date();
    const targetDate = new Date(goal.targetDate);
    let durationDays = Math.ceil(
      (Date.UTC(
        targetDate.getFullYear(),
        targetDate.getMonth(),
        targetDate.getDate()
      ) -
        Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) /
        86400000
    );

    if (!Number.isFinite(durationDays) || durationDays < 1) {
      durationDays = 30;
    }

    const aiContent = await generateRoadmapContent(goal, durationDays);
    const generated = validateGeneratedContent(aiContent, durationDays);

    const roadmap = new Roadmap({
      _id: new mongoose.Types.ObjectId(),
      userId: req.user.id,
      goalId: goal._id,
      ...generated.roadmap,
    });
    await roadmap.save();
    createdRoadmapId = roadmap._id;

    const milestones = generated.milestones.map((milestone) => ({
      _id: new mongoose.Types.ObjectId(),
      userId: req.user.id,
      roadmapId: roadmap._id,
      ...milestone,
      completed: false,
    }));
    milestoneIds = milestones.map((milestone) => milestone._id);
    const savedMilestones = await Milestone.insertMany(milestones);

    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    const tasks = generated.tasks.map((task) => {
      const dueDate = new Date(startDate);
      dueDate.setDate(dueDate.getDate() + task.dayNumber - 1);

      return {
        _id: new mongoose.Types.ObjectId(),
        userId: req.user.id,
        goalId: goal._id,
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: "Pending",
        completed: false,
        dueDate,
      };
    });
    taskIds = tasks.map((task) => task._id);
    const savedTasks = await Task.insertMany(tasks);

    // Save AI Resources
    if (generated.resources && generated.resources.length > 0) {
      const resourcesToSave = generated.resources.map((r) => ({
        _id: new mongoose.Types.ObjectId(),
        userId: req.user.id,
        goalId: goal._id,
        ...r,
      }));
      resourceIds = resourcesToSave.map((r) => r._id);
      await Resource.insertMany(resourcesToSave);
    }

    res.status(201).json({
      success: true,
      roadmap,
      milestones: savedMilestones,
      tasks: savedTasks,
    });
  } catch (error) {
    if (createdRoadmapId) {
      await Promise.all([
        Task.deleteMany({ _id: { $in: taskIds }, userId: req.user.id }),
        Milestone.deleteMany({
          _id: { $in: milestoneIds },
          userId: req.user.id,
        }),
        Resource.deleteMany({ _id: { $in: resourceIds }, userId: req.user.id }),
        Roadmap.deleteOne({
          _id: createdRoadmapId,
          userId: req.user.id,
        }),
      ]).catch((cleanupError) => {
        console.error("AI roadmap rollback failed:", cleanupError.message);
      });
    }

    console.error("AI roadmap generation failed:", error);
    if (error.code === "AI_NOT_CONFIGURED") {
      return res.status(503).json({
        success: false,
        message: "AI roadmap generation is not configured on the server.",
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A roadmap already exists for this goal.",
      });
    }

    res.status(502).json({
      success: false,
      message:
        error.message === "AI service returned invalid JSON." ||
        error.message === "AI service returned an empty response." ||
        error.message.startsWith("AI returned")
          ? "The AI returned an invalid roadmap structure. Please try again."
          : error.message || "Unable to generate roadmap. Please try again.",
    });
  } finally {
    activeGenerations.delete(lockKey);
  }
};

// Generate Quiz Controller
const generateQuiz = async (req, res) => {
  try {
    const { goalId, milestoneId } = req.body;

    if (!goalId || !milestoneId) {
      return res.status(400).json({
        success: false,
        message: "goalId and milestoneId are required.",
      });
    }

    const goal = await Goal.findOne({
      _id: goalId,
      userId: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found.",
      });
    }

    const milestone = await Milestone.findById(milestoneId);
    if (!milestone) {
      return res.status(404).json({
        success: false,
        message: "Milestone not found.",
      });
    }

    const quizData = await generateQuizContent(goal, milestone);

    res.status(200).json({
      success: true,
      quiz: quizData,
    });
  } catch (error) {
    console.error("AI Quiz error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to generate AI quiz. Please try again.",
    });
  }
};

// Suggest Resources Controller
const suggestResourcesForGoal = async (req, res) => {
  try {
    const { goalId } = req.body;

    if (!goalId) {
      return res.status(400).json({
        success: false,
        message: "goalId is required.",
      });
    }

    const goal = await Goal.findOne({
      _id: goalId,
      userId: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found.",
      });
    }

    const aiData = await generateSuggestedResourcesContent(goal);
    const rawResources = Array.isArray(aiData.resources) ? aiData.resources : [];

    const resourcesToSave = rawResources.map((r) => ({
      _id: new mongoose.Types.ObjectId(),
      userId: req.user.id,
      goalId: goal._id,
      title: r.title ? r.title.trim() : "Learning Resource",
      description: r.description ? r.description.trim() : "",
      url: r.url && r.url.startsWith("http") ? r.url.trim() : `https://google.com/search?q=${encodeURIComponent(r.title || goal.title)}`,
      type: ["Article", "Video", "Course", "Documentation", "Book", "Practice", "Other"].includes(r.type)
        ? r.type
        : "Article",
    }));

    if (resourcesToSave.length > 0) {
      await Resource.insertMany(resourcesToSave);
    }

    res.status(201).json({
      success: true,
      resources: resourcesToSave,
    });
  } catch (error) {
    console.error("Suggest Resources Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate AI resources.",
    });
  }
};

// Summarize Note Controller
const summarizeNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note content is required for summarization.",
      });
    }

    const summaryData = await summarizeNoteContent(title, content);
    res.status(200).json({
      success: true,
      summary: summaryData,
    });
  } catch (error) {
    console.error("Summarize Note Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate note summary.",
    });
  }
};

// Generate Flashcards Controller
const generateFlashcards = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note content is required to generate flashcards.",
      });
    }

    const flashcardData = await generateFlashcardsContent(title, content);
    res.status(200).json({
      success: true,
      flashcards: flashcardData.flashcards || [],
    });
  } catch (error) {
    console.error("Generate Flashcards Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate flashcards.",
    });
  }
};

module.exports = {
  generateRoadmap,
  generateQuiz,
  suggestResourcesForGoal,
  summarizeNote,
  generateFlashcards,
  validateGeneratedContent,
};



