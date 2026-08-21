const Goal = require("../models/Goal");
const Task = require("../models/Task");
const Roadmap = require("../models/Roadmap");

const getDashboard = async (req, res) => {
    try {

        // Goals
        const goals = await Goal.find({ user: req.user.id });

        const totalGoals = goals.length;
        const completedGoals = goals.filter(goal => goal.completed).length;

        // Tasks
        const tasks = await Task.find({ user: req.user.id });

        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;

        // Roadmaps
        const roadmaps = await Roadmap.find({ user: req.user.id });

        const totalRoadmaps = roadmaps.length;

        let totalTopics = 0;
        let completedTopics = 0;

        roadmaps.forEach((roadmap) => {
            roadmap.weeks.forEach((week) => {
                totalTopics += week.topics.length;

                week.topics.forEach((topic) => {
                    if (topic.completed) {
                        completedTopics++;
                    }
                });
            });
        });

        // Overall Progress
        const totalItems = totalGoals + totalTasks + totalTopics;

        const completedItems =
            completedGoals +
            completedTasks +
            completedTopics;

        const overallProgress =
            totalItems === 0
                ? 0
                : Math.round((completedItems / totalItems) * 100);

        res.json({
            goals: {
                total: totalGoals,
                completed: completedGoals
            },

            tasks: {
                total: totalTasks,
                completed: completedTasks,
                pending: pendingTasks
            },

            roadmaps: {
                total: totalRoadmaps,
                totalTopics,
                completedTopics
            },

            overallProgress
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboard
};