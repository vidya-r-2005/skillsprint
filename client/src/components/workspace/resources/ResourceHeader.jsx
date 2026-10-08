import { LibraryBig, Plus, Sparkles, X } from "lucide-react";
import { useState } from "react";
import API from "../../../services/api";

function ResourceHeader({ goal, onRefresh }) {
  const [showForm, setShowForm] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
    type: "Article",
  });

  const [saving, setSaving] = useState(false);

  const handleAiSuggest = async () => {
    if (!goal?._id) return;
    try {
      setGeneratingAi(true);
      await API.post("/ai/suggest-resources", { goalId: goal._id });
      await onRefresh();
    } catch (err) {
      console.error("AI Resource Suggest Error:", err);
      alert(err.response?.data?.message || "Failed to generate AI resources.");
    } finally {
      setGeneratingAi(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a resource title.");
      return;
    }

    if (!formData.url.trim()) {
      alert("Please enter a resource URL.");
      return;
    }

    if (!goal?._id) {
      alert("Goal ID is missing.");
      return;
    }

    try {
      setSaving(true);

      await API.post("/resources", {
        goalId: goal._id,
        title: formData.title,
        description: formData.description,
        url: formData.url,
        type: formData.type,
      });

      setFormData({
        title: "",
        description: "",
        url: "",
        type: "Article",
      });

      setShowForm(false);

      await onRefresh();
    } catch (error) {
      console.error("Failed to create resource:", error);

      alert(
        error.response?.data?.message ||
        "Failed to create resource."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <div className="flex items-center gap-2">
              <LibraryBig
                size={22}
                className="text-blue-600"
              />

              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Learning Resources
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              Resource Hub
            </h1>

            <p className="mt-2 text-slate-500">
              Videos, articles, books and practice platforms
              for your current learning goal.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={generatingAi}
              onClick={handleAiSuggest}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              <Sparkles size={18} className={generatingAi ? "animate-spin" : ""} />
              {generatingAi ? "Generating AI Resources..." : "✨ AI Suggest Resources"}
            </button>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Add Resource
            </button>
          </div>

        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Add Resource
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
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Resource Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. React Documentation"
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
                  rows="3"
                  placeholder="What is this resource useful for?"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  URL
                </label>

                <input
                  type="url"
                  name="url"
                  value={formData.url}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Resource Type
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="Article">Article</option>
                  <option value="Video">Video</option>
                  <option value="Course">Course</option>
                  <option value="Documentation">
                    Documentation
                  </option>
                  <option value="Book">Book</option>
                  <option value="Practice">Practice</option>
                  <option value="Other">Link</option>
                  
                </select>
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
                  disabled={saving}
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? "Adding..." : "Add Resource"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ResourceHeader;