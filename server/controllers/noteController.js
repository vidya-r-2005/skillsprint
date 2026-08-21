const Note = require("../models/Note");
const Goal = require("../models/Goal");

// ==============================
// Create Note
// ==============================

const createNote = async (req, res) => {
  try {
    const {
      goalId,
      title,
      content,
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

    const note = await Note.create({
      userId: req.user.id,
      goalId,
      title,
      content,
      tags,
    });

    res.status(201).json({
      success: true,
      note,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create note",
      error: error.message,
    });
  }
};


// ==============================
// Get Notes By Goal
// ==============================

const getNotesByGoal = async (req, res) => {
  try {
    const notes = await Note.find({
      goalId: req.params.goalId,
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch notes",
    });
  }
};


// ==============================
// Update Note
// ==============================

const updateNote = async (req, res) => {
  try {
    const {
      title,
      content,
      tags,
    } = req.body;

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title,
        content,
        tags,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.status(200).json({
      success: true,
      note,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update note",
    });
  }
};


// ==============================
// Delete Note
// ==============================

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete note",
    });
  }
};


module.exports = {
  createNote,
  getNotesByGoal,
  updateNote,
  deleteNote,
};