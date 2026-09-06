import {
  Play,
  ExternalLink,
  BookOpen,
  FileText,
  Link2,
  GraduationCap,
  Code2,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import API from "../../../services/api";

function ResourceCard({ resource, onRefresh }) {
  const [showEditForm, setShowEditForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: resource.title || "",
    description: resource.description || "",
    url: resource.url || "",
    type: resource.type || "Other",
  });

  const icons = {
    Video: <Play size={26} className="text-red-500" />,
    Article: <FileText size={26} className="text-blue-600" />,
    Book: <BookOpen size={26} className="text-purple-600" />,
    Course: <GraduationCap size={26} className="text-green-600" />,
    Documentation: <FileText size={26} className="text-blue-600" />,
    Practice: <Code2 size={26} className="text-green-600" />,
    Link: <Link2 size={26} className="text-orange-500" />,
    Other: <Link2 size={26} className="text-orange-500" />,
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOpen = () => {
    window.open(resource.url, "_blank", "noopener,noreferrer");
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/resources/${resource._id}`);
      await onRefresh();
    } catch (error) {
      console.error("Failed to delete resource:", error);

      alert(
        error.response?.data?.message ||
        "Failed to delete resource."
      );
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter a resource title.");
      return;
    }

    if (!formData.url.trim()) {
      alert("Please enter a resource URL.");
      return;
    }

    try {
      setSaving(true);

      await API.put(`/resources/${resource._id}`, {
        title: formData.title,
        description: formData.description,
        url: formData.url,
        type: formData.type,
      });

      setShowEditForm(false);
      await onRefresh();
    } catch (error) {
      console.error("Failed to update resource:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update resource."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

        {/* Top */}

        <div className="flex items-center justify-between">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
            {icons[resource.type] || (
              <Link2 size={26} className="text-orange-500" />
            )}
          </div>

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={() => setShowEditForm(true)}
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
              title="Edit resource"
            >
              <Pencil size={18} />
            </button>

            <button
              type="button"
              onClick={handleDelete}
              className="rounded-xl p-2 text-red-500 transition hover:bg-red-50"
              title="Delete resource"
            >
              <Trash2 size={18} />
            </button>

          </div>

        </div>

        {/* Title */}

        <h2 className="mt-6 text-xl font-bold text-slate-900">
          {resource.title}
        </h2>

        {/* Description */}

        <p className="mt-2 line-clamp-3 text-slate-500">
          {resource.description ||
            "No description provided."}
        </p>

        {/* Type */}

        <div className="mt-5">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {resource.type}
          </span>
        </div>

        {/* Footer */}

        <div className="mt-8 flex items-center justify-between">

          <button
            type="button"
            onClick={handleOpen}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
          >
            Open
            <ExternalLink size={18} />
          </button>

          <span className="max-w-[180px] truncate text-sm text-slate-400">
            {resource.url}
          </span>

        </div>

      </div>

      {/* Edit Modal */}

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Edit Resource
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

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Resource Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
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
                  <option value="Other">Other</option>
                </select>
              </div>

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
                  disabled={saving}
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </>
  );
}

export default ResourceCard;