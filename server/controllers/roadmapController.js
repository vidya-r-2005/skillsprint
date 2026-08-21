const Roadmap = require("../models/Roadmap");
const Goal = require("../models/Goal");

// ==============================
// Create Roadmap
// ==============================

const createRoadmap = async (req, res) => {
  try {
    const {
      goalId,
      title,
      description,
    } = req.body;

    // Check if goal belongs to user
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

    // Check if roadmap already exists
    const existingRoadmap = await Roadmap.findOne({
      goalId,
      userId: req.user.id,
    });

    if (existingRoadmap) {
      return res.status(400).json({
        success: false,
        message: "Roadmap already exists for this goal",
      });
    }

    const roadmap = await Roadmap.create({
      userId: req.user.id,
      goalId,
      title,
      description,
    });

    res.status(201).json({
      success: true,
      roadmap,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create roadmap",
      error: error.message,
    });
  }
};


// ==============================
// Get Roadmap By Goal
// ==============================

const getRoadmapByGoal = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({
      goalId: req.params.goalId,
      userId: req.user.id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found",
      });
    }

    res.status(200).json({
      success: true,
      roadmap,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch roadmap",
    });
  }
};


// ==============================
// Update Roadmap
// ==============================

const updateRoadmap = async (req, res) => {
  try {
    const {
      title,
      description,
    } = req.body;

    const roadmap = await Roadmap.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title,
        description,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found",
      });
    }

    res.status(200).json({
      success: true,
      roadmap,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update roadmap",
    });
  }
};


// ==============================
// Delete Roadmap
// ==============================

const deleteRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Roadmap deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete roadmap",
    });
  }
};


module.exports = {
  createRoadmap,
  getRoadmapByGoal,
  updateRoadmap,
  deleteRoadmap,
};