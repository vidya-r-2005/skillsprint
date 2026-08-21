const Milestone = require("../models/Milestone");
const Roadmap = require("../models/Roadmap");

// ==============================
// Create Milestone
// ==============================

const createMilestone = async (req, res) => {
  try {
    const {
      roadmapId,
      title,
      description,
      weekNumber,
    } = req.body;

    // Check roadmap belongs to user
    const roadmap = await Roadmap.findOne({
      _id: roadmapId,
      userId: req.user.id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found",
      });
    }

    const milestone = await Milestone.create({
      userId: req.user.id,
      roadmapId,
      title,
      description,
      weekNumber,
    });

    res.status(201).json({
      success: true,
      milestone,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create milestone",
      error: error.message,
    });
  }
};


// ==============================
// Get Milestones By Roadmap
// ==============================

const getMilestonesByRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({
      _id: req.params.roadmapId,
      userId: req.user.id,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found",
      });
    }

    const milestones = await Milestone.find({
      roadmapId: req.params.roadmapId,
      userId: req.user.id,
    }).sort({
      weekNumber: 1,
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      count: milestones.length,
      milestones,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch milestones",
    });
  }
};


// ==============================
// Update Milestone
// ==============================

const updateMilestone = async (req, res) => {
  try {
    const {
      title,
      description,
      weekNumber,
      completed,
    } = req.body;

    const milestone = await Milestone.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title,
        description,
        weekNumber,
        completed,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!milestone) {
      return res.status(404).json({
        success: false,
        message: "Milestone not found",
      });
    }

    res.status(200).json({
      success: true,
      milestone,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update milestone",
    });
  }
};


// ==============================
// Toggle Milestone
// ==============================

const toggleMilestone = async (req, res) => {
  try {
    const milestone = await Milestone.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!milestone) {
      return res.status(404).json({
        success: false,
        message: "Milestone not found",
      });
    }

    milestone.completed = !milestone.completed;

    await milestone.save();

    res.status(200).json({
      success: true,
      milestone,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update milestone",
    });
  }
};


// ==============================
// Delete Milestone
// ==============================

const deleteMilestone = async (req, res) => {
  try {
    const milestone = await Milestone.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!milestone) {
      return res.status(404).json({
        success: false,
        message: "Milestone not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Milestone deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete milestone",
    });
  }
};


module.exports = {
  createMilestone,
  getMilestonesByRoadmap,
  updateMilestone,
  toggleMilestone,
  deleteMilestone,
};