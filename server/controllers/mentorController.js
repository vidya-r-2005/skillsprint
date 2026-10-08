const { GoogleGenAI } = require("@google/genai");
const { generateWithRetryAndFallback } = require("../services/aiService");

const MentorConversation = require("../models/MentorConversation");
const Goal = require("../models/Goal");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==============================
// Chat With AI Mentor
// ==============================

const chatWithMentor = async (req, res) => {
  try {
    const {
      goalId,
      question,
    } = req.body;

    // Validate input
    if (!goalId || !question) {
      return res.status(400).json({
        success: false,
        message: "goalId and question are required",
      });
    }

    // Check if goal belongs to logged-in user
    const goal = await Goal.findOne({
      _id: goalId,
      userId: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }


    // ==============================
    // AI Instructions
    // ==============================

    const instructions = `
You are SkillSprint AI Mentor.

You are helping a student achieve their learning goal.

Goal:
${goal.title}

Goal Type:
${goal.goalType}

Current Level:
${goal.currentLevel}

Daily Study Hours:
${goal.dailyStudyHours}

Target Date:
${new Date(goal.targetDate).toLocaleDateString()}

Current Progress:
${goal.progress}%

Your responsibilities:
- Explain concepts clearly.
- Give practical learning advice.
- Adapt explanations to the student's current level.
- Give examples when useful.
- Help the student stay on track.
- Keep responses useful and reasonably concise.
- Encourage the student without being overly verbose.

Answer the student's question directly.
`;


    // ==============================
    // Generate AI Response with Retry & Fallback
    // ==============================

    const promptContents = `
${instructions}

Student's Question:
${question}
    `;

    const response = await generateWithRetryAndFallback(ai, {}, promptContents);

    const aiResponse = response.text;



    // ==============================
    // Save Conversation
    // ==============================

    const conversation = await MentorConversation.create({
      userId: req.user.id,
      goalId,
      question,
      response: aiResponse,
    });


    // ==============================
    // Send Response
    // ==============================

    res.status(201).json({
      success: true,
      conversation,
    });

  } catch (error) {

    console.error("AI Mentor Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to communicate with AI Mentor",
      error: error.message,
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