import { NotebookPen, Plus, X } from "lucide-react";
import { useState } from "react";
import API from "../../../services/api";

function NotesHeader({ goal, onRefresh }) {
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a note title.");
      return;
    }

    if (!goal?._id) {
      alert("Goal ID is missing.");
      return;
    }

    try {
      setSaving(true);

      await API.post("/notes", {
        goalId: goal._id,
        title: title.trim(),
        content: "",
        tags: [],
      });

      setTitle("");
      setShowForm(false);

      await onRefresh();
    } catch (error) {
      console.error("Failed to create note:", error);

      alert(
        error.response?.data?.message ||
        "Failed to create note."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <NotebookPen
                size={22}
                className="text-blue-600"
              />

              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Notes Workspace
              </span>

            </div>

            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              Learning Notes
            </h1>

            <p className="mt-2 text-slate-500">
              Capture concepts, revision points and important ideas while studying.
            </p>

          </div>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            New Note
          </button>

        </div>

      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Create New Note
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={22} />
              </button>

            </div>

            <form
              onSubmit={handleCreate}
              className="mt-6 space-y-5"
            >

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Note Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Binary Search"
                  autoFocus
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setTitle("");
                  }}
                  className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? "Creating..." : "Create Note"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </>
  );
}

export default NotesHeader;