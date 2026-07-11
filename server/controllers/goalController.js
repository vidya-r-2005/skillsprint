const Goal = require("../models/Goal");

// Create Goal
const createGoal = async (req, res) => {
  try {
    const {
      title,
      description,
      goalType,
      targetDate,
      dailyStudyHours,
      currentLevel,
      learningStyle,
      priority,
    } = req.body;

    const goal = await Goal.create({
      userId: req.user.id,
      title,
      description,
      goalType,
      category: goalType,
      targetDate,
      dailyStudyHours,
      currentLevel,
      learningStyle,
      priority,
    });

    res.status(201).json({
      success: true,
      goal,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create goal",
      error: error.message,
    });
  }
};

// Get All Goals
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: goals.length,
      goals,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch goals",
    });
  }
};

// Get Goal By ID
const getGoalById = async (req, res) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    res.status(200).json({
      success: true,
      goal,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch goal",
    });
  }
};

module.exports = {
  createGoal,
  getGoals,
  getGoalById,
};