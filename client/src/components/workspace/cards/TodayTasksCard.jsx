import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Plus,
} from "lucide-react";

import API from "../../../services/api";

function TodayTasksCard({ goal, setActiveTab}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTodayTasks = async () => {
    if (!goal?._id) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const res = await API.get(`/tasks/goal/${goal._id}`);

      const allTasks = res.data.tasks || [];

      const today = new Date();

      const todayTasks = allTasks.filter((task) => {
        if (!task.dueDate) return false;

        const dueDate = new Date(task.dueDate);

        return (
          dueDate.getDate() === today.getDate() &&
          dueDate.getMonth() === today.getMonth() &&
          dueDate.getFullYear() === today.getFullYear()
        );
      });

      setTasks(todayTasks);
    } catch (error) {
      console.error(
        "Failed to fetch today's tasks:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodayTasks();
  }, [goal?._id]);

  const toggleTask = async (id) => {
    try {
      await API.patch(`/tasks/${id}/toggle`);

      await fetchTodayTasks();
    } catch (error) {
      console.error(
        "Failed to toggle task:",
        error
      );
    }
  };

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completed / tasks.length) * 100
        );

  return (
    <section className="rounded-3xl bg-white border border-slate-200 shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between p-7 border-b">

        <div>

          <h2 className="text-2xl font-bold">
            Today's Tasks
          </h2>

          <p className="mt-1 text-slate-500">
            {loading
              ? "Loading tasks..."
              : `${completed} of ${tasks.length} completed`}
          </p>

        </div>

        <div className="flex items-center gap-5">

          <div className="w-40">

            <div className="h-2 rounded-full bg-slate-200">

              <div
                className="h-2 rounded-full bg-green-500 transition-all"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>

          <button
              type="button"
              onClick={() => setActiveTab("tasks")}
              className="h-11 w-11 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700"
              title="Add Task"
          >
              <Plus size={20} />
          </button>

        </div>

      </div>

      {/* Loading */}

      {loading && (
        <div className="p-8 text-center text-slate-500">
          Loading today's tasks...
        </div>
      )}

      {/* No Tasks */}

      {!loading && tasks.length === 0 && (
        <div className="p-8 text-center">

          <h3 className="font-semibold text-slate-700">
            No tasks due today
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Add a task with today's due date to see it here.
          </p>

        </div>
      )}

      {/* Tasks */}

      {!loading && tasks.length > 0 && (
        <div className="divide-y">

          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex items-center justify-between px-7 py-5 hover:bg-slate-50 transition"
            >

              <div
                className="flex items-center gap-4 cursor-pointer"
                onClick={() => toggleTask(task._id)}
              >

                {task.completed ? (
                  <CheckCircle2
                    size={22}
                    className="text-green-500"
                  />
                ) : (
                  <Circle
                    size={22}
                    className="text-slate-400 hover:text-blue-600"
                  />
                )}

                <div>

                  <h3
                    className={`font-semibold ${
                      task.completed
                        ? "line-through text-slate-400"
                        : "text-slate-900"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <div className="flex gap-3 mt-2">

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                      {task.priority || "Medium"} Priority
                    </span>

                    <span className="text-sm text-slate-500">
                      {task.status || "Pending"}
                    </span>

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default TodayTasksCard;