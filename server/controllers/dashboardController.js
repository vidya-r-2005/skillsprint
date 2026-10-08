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

        // Streak Calculation
        const completedTaskDocs = tasks.filter((t) => t.completed && t.updatedAt);
        const uniqueDates = new Set();
        completedTaskDocs.forEach((t) => {
          const dateStr = new Date(t.updatedAt).toISOString().split("T")[0];
          uniqueDates.add(dateStr);
        });

        const todayStr = new Date().toISOString().split("T")[0];
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];

        let streak = 0;
        let checkDate = new Date();

        if (!uniqueDates.has(todayStr) && uniqueDates.has(yesterdayStr)) {
          checkDate = yesterday;
        }

        while (true) {
          const dStr = checkDate.toISOString().split("T")[0];
          if (uniqueDates.has(dStr)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }

        if (streak === 0 && completedTasks > 0) {
          streak = 1;
        }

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

            streak,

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