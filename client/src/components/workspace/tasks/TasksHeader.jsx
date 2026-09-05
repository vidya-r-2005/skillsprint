import { Plus, ClipboardCheck, X } from "lucide-react";
import { useState } from "react";

function TasksHeader({ onAddTask }) {
  
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    const success = await onAddTask(formData);

    if (success) {
      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
      });

      setShowForm(false);
    }
  };

  return (
    <>
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-7">
        <div className="flex items-center justify-between">

          <div>
            <div className="flex items-center gap-2">
              <ClipboardCheck
                className="text-blue-600"
                size={22}
              />

              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Task Manager
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              Manage Your Learning Tasks
            </h1>

            <p className="mt-2 text-slate-500">
              Stay productive by organizing your daily learning tasks.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-white font-semibold transition hover:bg-blue-700"
          >
            <Plus size={20} />
            Add Task
          </button>

        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Add New Task
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={22} />
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Task Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Solve 3 LeetCode problems"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Add task details..."
                  rows="3"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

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

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Create Task
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </>
  );
}

export default TasksHeader;