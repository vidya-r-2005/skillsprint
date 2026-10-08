const { GoogleGenAI } = require("@google/genai");
const { generateWithRetryAndFallback } = require("../services/aiService");

const MentorConversation = require("../models/MentorConversation");
const Goal = require("../models/Goal");
const Roadmap = require("../models/Roadmap");
const Milestone = require("../models/Milestone");
const Task = require("../models/Task");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==============================
// Chat With AI Mentor
// ==============================

const chatWithMentor = async (req, res) => {
  try {
    const { goalId, question, message } = req.body;
    const userQuery = (question || message || "").trim();

    // Validate input
    if (!goalId || !userQuery) {
      return res.status(400).json({
        success: false,
        message: "goalId and a non-empty question/message are required.",
      });
    }

    // Check if goal belongs to authenticated user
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

    // Retrieve Roadmap context
    const roadmap = await Roadmap.findOne({
      goalId: goal._id,
      userId: req.user.id,
    });

    // Retrieve Milestones context
    let milestones = [];
    if (roadmap) {
      milestones = await Milestone.find({
        roadmapId: roadmap._id,
        userId: req.user.id,
      }).sort({ weekNumber: 1 });
    }

    // Retrieve Tasks context
    const tasks = await Task.find({
      goalId: goal._id,
      userId: req.user.id,
    }).sort({ dueDate: 1 });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.completed);
    const pendingTasks = tasks.filter((t) => !t.completed);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayTasks = pendingTasks.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate);
      d.setHours(0, 0, 0, 0);
      return d.getTime() === today.getTime();
    });

    const overdueTasks = pendingTasks.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate);
      d.setHours(0, 0, 0, 0);
      return d.getTime() < today.getTime();
    });

    const upcomingTasks = pendingTasks.filter((t) => {
      if (!t.dueDate) return false;
      const d = new Date(t.dueDate);
      d.setHours(0, 0, 0, 0);
      return d.getTime() > today.getTime();
    });

    const completedMilestones = milestones.filter((m) => m.completed);
    const pendingMilestones = milestones.filter((m) => !m.completed);
    const activeMilestone = pendingMilestones[0] || null;

    // Retrieve recent conversation history for context (last 6 exchanges)
    const historyDocs = await MentorConversation.find({
      goalId: goal._id,
      userId: req.user.id,
    })
      .sort({ createdAt: -1 })
      .limit(6);

    const history = historyDocs.reverse();

    let historyText = "";
    if (history.length > 0) {
      historyText =
        "RECENT CONVERSATION HISTORY:\n" +
        history
          .map(
            (item) =>
              `Student: ${item.question}\nAI Mentor: ${item.response}`
          )
          .join("\n\n") +
        "\n\n";
    }

    // AI System Instructions with Rich Goal Context
    const instructions = `
You are SkillSprint AI Mentor — a personal learning coach for this student.

STUDENT'S GOAL CONTEXT:
- Goal Title: ${goal.title}
- Goal Type: ${goal.goalType}
- Target Date: ${new Date(goal.targetDate).toLocaleDateString()}
- Current Level: ${goal.currentLevel}
- Daily Study Hours: ${goal.dailyStudyHours} hrs/day
- Overall Progress: ${goal.progress}% (${completedTasks.length}/${totalTasks} tasks completed)

ROADMAP & MILESTONES:
- Roadmap Title: ${roadmap ? roadmap.title : "Not generated yet"}
- Active Milestone: ${
      activeMilestone
        ? `Week ${activeMilestone.weekNumber}: ${activeMilestone.title}`
        : "None"
    }
- Completed Milestones (${completedMilestones.length}/${milestones.length}): ${
      completedMilestones.map((m) => m.title).join(", ") || "None"
    }
- Pending Milestones: ${
      pendingMilestones.map((m) => `Week ${m.weekNumber}: ${m.title}`).join("; ") || "None"
    }

TASKS SNAPSHOT:
- Pending Tasks Today: ${
      todayTasks.map((t) => `"${t.title}" (${t.priority} priority)`).join(", ") ||
      "No pending tasks scheduled specifically for today"
    }
- Overdue Tasks (${overdueTasks.length}): ${
      overdueTasks.map((t) => `"${t.title}"`).slice(0, 3).join(", ") || "None"
    }
- Upcoming Tasks: ${
      upcomingTasks.map((t) => `"${t.title}"`).slice(0, 3).join(", ") || "None"
    }

INSTRUCTIONS:
1. Provide concise, clear, and highly actionable advice tailored specifically to the student's actual goal, active milestone, and task status.
2. If the user asks what to focus on today or what to do next, refer directly to their pending tasks or active milestone.
3. If the user asks for explanations of concepts (e.g. React props, REST APIs), explain clearly with simple examples or short code snippets.
4. If the user asks about progress or being on track, reference their actual progress percentage (${goal.progress}%) and task counts.
5. Use markdown formatting (bolding, lists, code blocks) for clean readability.
6. Stay encouraging, helpful, and focused on learning. Do not invent fake progress or claim to complete tasks for the user.
`;

    const promptContents = `
${instructions}

${historyText}STUDENT'S NEW QUESTION:
${userQuery}
`;

    // Generate response using Gemini with retry & fallback
    const response = await generateWithRetryAndFallback(ai, {}, promptContents);
    const aiResponse = response.text;

    // Save Conversation
    const conversation = await MentorConversation.create({
      userId: req.user.id,
      goalId: goal._id,
      question: userQuery,
      response: aiResponse,
    });

    res.status(201).json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("AI Mentor Error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to reach the AI Mentor. Please try again.",
    });
  }
};


// ==============================
// Get Mentor History
// ==============================

const getMentorHistory = async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.goalId,
      userId: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    const conversations = await MentorConversation.find({
      goalId: req.params.goalId,
      userId: req.user.id,
    }).sort({
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      count: conversations.length,
      conversations,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch mentor history",
    });
  }
};


// ==============================
// Delete Mentor History
// ==============================

const deleteMentorHistory = async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.goalId,
      userId: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    await MentorConversation.deleteMany({
      goalId: req.params.goalId,
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      message: "Mentor history deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to delete mentor history",
    });
  }
};


// ==============================
// Exports
// ==============================

module.exports = {
  chatWithMentor,
  getMentorHistory,
  deleteMentorHistory,
};