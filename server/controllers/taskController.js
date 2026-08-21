const Task = require("../models/Task");
const Goal = require("../models/Goal");

// ==============================
// Update Goal Progress
// ==============================

const updateGoalProgress = async (goalId) => {
  const totalTasks = await Task.countDocuments({
    goalId: goalId,
  });

  const completedTasks = await Task.countDocuments({
    goalId: goalId,
    completed: true,
  });

  let progress = 0;

  if (totalTasks > 0) {
    progress = Math.round(
      (completedTasks / totalTasks) * 100
    );
  }

  await Goal.findByIdAndUpdate(goalId, {
    progress: progress,
  });
};


// ==============================
// Create Task
// ==============================

const createTask = async (req, res) => {
  try {
    const {
      goalId,
      title,
      description,
      priority,
      dueDate,
    } = req.body;

    // Check if goal exists and belongs to user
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

    const task = await Task.create({
      userId: req.user.id,
      goalId,
      title,
      description,
      priority,
      dueDate,
    });

    await updateGoalProgress(goalId);

    res.status(201).json({
      success: true,
      task,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create task",
      error: error.message,
    });
  }
};


// ==============================
// Get Tasks By Goal
// ==============================

const getTasksByGoal = async (req, res) => {
  try {
    const tasks = await Task.find({
      goalId: req.params.goalId,
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};


// ==============================
// Update Task
// ==============================

const updateTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      completed,
      dueDate,
    } = req.body;

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title,
        description,
        priority,
        status,
        completed,
        dueDate,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await updateGoalProgress(task.goalId);

    res.status(200).json({
      success: true,
      task,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
};


// ==============================
// Delete Task
// ==============================

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await updateGoalProgress(task.goalId);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
};


// ==============================
// Toggle Task Completion
// ==============================

const toggleTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    task.completed = !task.completed;

    task.status = task.completed
      ? "Completed"
      : "Pending";

    await task.save();

    await updateGoalProgress(task.goalId);

    res.status(200).json({
      success: true,
      task,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
};


// ==============================
// Exports
// ==============================

module.exports = {
  createTask,
  getTasksByGoal,
  updateTask,
  deleteTask,
  toggleTask,
};