const Resource = require("../models/Resource");
const Goal = require("../models/Goal");

// ==============================
// Create Resource
// ==============================

const createResource = async (req, res) => {
  try {
    const {
      goalId,
      title,
      source,
      category,
      url,
      rating,
      tags,
    } = req.body;

    // Check goal belongs to logged-in user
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

    const resource = await Resource.create({
      userId: req.user.id,
      goalId,
      title,
      source,
      category,
      url,
      rating,
      tags,
    });

    res.status(201).json({
      success: true,
      resource,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create resource",
      error: error.message,
    });
  }
};


// ==============================
// Get Resources By Goal
// ==============================

const getResourcesByGoal = async (req, res) => {
  try {
    const resources = await Resource.find({
      goalId: req.params.goalId,
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch resources",
    });
  }
};


// ==============================
// Update Resource
// ==============================

const updateResource = async (req, res) => {
  try {
    const {
      title,
      source,
      category,
      url,
      rating,
      tags,
    } = req.body;

    const resource = await Resource.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title,
        source,
        category,
        url,
        rating,
        tags,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Resource not found",
      });
    }

    res.status(200).json({
      success: true,
      resource,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update resource",
    });
  }
};


// ==============================
// Delete Resource
// ==============================

const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Resource not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resource deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete resource",
    });
  }
};


module.exports = {
  createResource,
  getResourcesByGoal,
  updateResource,
  deleteResource,
};