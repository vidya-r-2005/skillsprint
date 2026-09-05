import { useState } from "react";

import {
  CheckCircle2,
  Circle,
  CalendarDays,
  Clock3,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import API from "../../../services/api";

function TaskCard({ task, onRefresh }) {
  const [showEditForm, setShowEditForm] = useState(false);

  const [formData, setFormData] = useState({
    title: task.title || "",
    description: task.description || "",
    priority: task.priority || "Medium",
    dueDate: task.dueDate
      ? new Date(task.dueDate).toISOString().split("T")[0]
      : "",
  });

  const priorityStyles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  // ==============================
  // Toggle Task
  // ==============================

  const handleToggle = async () => {
    try {
      await API.patch(`/tasks/${task._id}/toggle`);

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
      await API.delete(`/tasks/${task._id}`);

      onRefresh();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  // ==============================
  // Edit Task
  // ==============================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    try {
      await API.put(`/tasks/${task._id}`, {
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        dueDate: formData.dueDate || null,
      });

      setShowEditForm(false);

      await onRefresh();
    } catch (error) {
      console.error("Failed to update task:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update task."
      );
    }
  };

  return (
    <>
      <div
        className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
          task.completed ? "opacity-80" : ""
        }`}
      >
        <div className="flex items-start justify-between">

          {/* Left */}

          <div className="flex items-start gap-4">

            <button
              type="button"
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
              type="button"
              onClick={() => setShowEditForm(true)}
              className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100"
              title="Edit task"
            >
              <Pencil size={18} />
            </button>

            <button
              type="button"
              onClick={handleDelete}
              className="rounded-xl border border-red-200 p-3 text-red-600 transition hover:bg-red-50"
              title="Delete task"
            >
              <Trash2 size={18} />
            </button>

          </div>

        </div>
      </div>

      {/* ==============================
          EDIT MODAL
      ============================== */}

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Edit Task
              </h2>

              <button
                type="button"
                onClick={() => setShowEditForm(false)}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={22} />
              </button>

            </div>

            <form
              onSubmit={handleEdit}
              className="mt-6 space-y-5"
            >

              {/* Title */}

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Task Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Description */}

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Priority */}

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Priority
                </label>

                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              {/* Due Date */}

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Due Date
                </label>

                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Buttons */}

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowEditForm(false)}
                  className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Save Changes
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </>
  );
}

export default TaskCard;