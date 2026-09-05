const Goal = require("../models/Goal");
const Task = require("../models/Task");
const Roadmap = require("../models/Roadmap");

const getDashboard = async (req, res) => {
    try {

        // Goals
        const goals = await Goal.find({ userId: req.user.id });

        const totalGoals = goals.length;
        const completedGoals = goals.filter(
            goal => goal.progress === 100
        ).length;

        // Tasks
        const tasks = await Task.find({ userId: req.user.id });

        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(
            task => task.completed
        ).length;

        const pendingTasks = totalTasks - completedTasks;

        // Roadmaps
        const roadmaps = await Roadmap.find({
            userId: req.user.id
        });

        const totalRoadmaps = roadmaps.length;

        let totalTopics = 0;
        let completedTopics = 0;

        roadmaps.forEach((roadmap) => {

            if (!roadmap.weeks) return;

            roadmap.weeks.forEach((week) => {

                if (!week.topics) return;

                totalTopics += week.topics.length;

                week.topics.forEach((topic) => {

                    if (topic.completed) {
                        completedTopics++;
                    }

                });

            });

        });

        // Overall Progress
        const totalItems =
            totalGoals +
            totalTasks +
            totalTopics;

        const completedItems =
            completedGoals +
            completedTasks +
            completedTopics;

        const overallProgress =
            totalItems === 0
                ? 0
                : Math.round(
                    (completedItems / totalItems) * 100
                );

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

        console.error("Dashboard Error:", error);

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    getDashboard
};