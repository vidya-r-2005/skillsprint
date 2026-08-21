import {
  CheckCircle2,
  Circle,
  CalendarDays,
  Clock3,
  Pencil,
  Trash2,
} from "lucide-react";

import axios from "axios";

function TaskCard({ task, onRefresh }) {

  const priorityStyles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  const token = localStorage.getItem("token");

  // ==============================
  // Toggle Task
  // ==============================

  const handleToggle = async () => {
    try {

      await axios.patch(
        `http://localhost:5000/api/tasks/${task._id}/toggle`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onRefresh();

    } catch (error) {
      console.error("Failed to toggle task:", error);
    }
  };


  // ==============================
  // Delete Task
  // ==============================

  const handleDelete = async () => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/tasks/${task._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onRefresh();

    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };


  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        task.completed ? "opacity-80" : ""
      }`}
    >

      <div className="flex items-start justify-between">

        {/* Left */}

        <div className="flex items-start gap-4">

          <button
            className="mt-1"
            onClick={handleToggle}
          >

            {task.completed ? (
              <CheckCircle2
                size={24}
                className="text-green-500"
              />
            ) : (
              <Circle
                size={24}
                className="text-slate-400 hover:text-blue-600"
              />
            )}

          </button>


          <div>

            <h3
              className={`text-xl font-semibold ${
                task.completed
                  ? "line-through text-slate-400"
                  : "text-slate-900"
              }`}
            >
              {task.title}
            </h3>


            {/* Tags */}

            <div className="mt-4 flex flex-wrap gap-3">

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  priorityStyles[task.priority]
                }`}
              >
                {task.priority} Priority
              </span>

              {task.category && (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {task.category}
                </span>
              )}

            </div>


            {/* Meta */}

            <div className="mt-5 flex flex-wrap gap-6 text-sm text-slate-500">

              {task.duration && (
                <div className="flex items-center gap-2">
                  <Clock3 size={16} />
                  {task.duration}
                </div>
              )}

              {task.dueDate && (
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />

                  Due:{" "}
                  {new Date(task.dueDate).toLocaleDateString()}
                </div>
              )}

            </div>

          </div>

        </div>


        {/* Right */}

        <div className="flex gap-2">

          <button
            className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100"
            title="Edit task"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={handleDelete}
            className="rounded-xl border border-red-200 p-3 text-red-600 transition hover:bg-red-50"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default TaskCard;