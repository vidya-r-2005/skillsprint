import {
  CheckCircle2,
  Circle,
  Lock,
  ChevronDown,
  ChevronUp,
  CalendarDays,
  ArrowRight,
  Pencil,
  Trash2,
  X,
  Brain,
} from "lucide-react";
import { useState } from "react";
import API from "../../../services/api";
import QuizModal from "./QuizModal";

function MilestoneCard({ goalId, milestone, onRefresh }) {
  const [expanded, setExpanded] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);


  const [formData, setFormData] = useState({
    title: milestone.title || "",
    description: milestone.description || "",
    weekNumber: milestone.weekNumber || 1,
  });

  const getStatusIcon = () => {
    switch (milestone.status) {
      case "completed":
        return (
          <CheckCircle2
            size={28}
            className="text-green-500"
          />
        );

      case "current":
        return (
          <Circle
            size={28}
            className="text-blue-600 fill-blue-600"
          />
        );

      default:
        return (
          <Lock
            size={26}
            className="text-slate-400"
          />
        );
    }
  };

  const getStatusBadge = () => {
    switch (milestone.status) {
      case "completed":
        return (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            Completed
          </span>
        );

      case "current":
        return (
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            Current
          </span>
        );

      default:
        return (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Locked
          </span>
        );
    }
  };

  // ==============================
  // Toggle Milestone
  // ==============================

  const handleToggle = async () => {
    if (milestone.status === "locked") {
      return;
    }

    try {
      setUpdating(true);

      await API.patch(
        `/milestones/${milestone._id}/toggle`
      );

      await onRefresh();

    } catch (error) {
      console.error(
        "Failed to toggle milestone:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to update milestone."
      );

    } finally {
      setUpdating(false);
    }
  };

  // ==============================
  // Edit Milestone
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
      alert("Please enter a milestone title.");
      return;
    }

    try {
      setUpdating(true);

      await API.put(
        `/milestones/${milestone._id}`,
        {
          title: formData.title,
          description: formData.description,
          weekNumber: Number(formData.weekNumber),
          completed: milestone.completed,
        }
      );

      setShowEditForm(false);

      await onRefresh();

    } catch (error) {
      console.error(
        "Failed to update milestone:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to update milestone."
      );

    } finally {
      setUpdating(false);
    }
  };

  // ==============================
  // Delete Milestone
  // ==============================

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this milestone?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setUpdating(true);

      await API.delete(
        `/milestones/${milestone._id}`
      );

      await onRefresh();

    } catch (error) {
      console.error(
        "Failed to delete milestone:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete milestone."
      );

    } finally {
      setUpdating(false);
    }
  };

  return (
    <>
      <div
        className={`rounded-3xl border p-6 shadow-sm transition-all ${
          milestone.status === "current"
            ? "border-blue-500 bg-blue-50"
            : "border-slate-200 bg-white"
        }`}
      >

        {/* Header */}

        <div className="flex items-start justify-between">

          <div className="flex gap-4">

            <button
              type="button"
              onClick={handleToggle}
              disabled={
                updating ||
                milestone.status === "locked"
              }
              className="mt-1"
              title={
                milestone.status === "locked"
                  ? "Complete previous milestones first"
                  : "Toggle completion"
              }
            >
              {getStatusIcon()}
            </button>

            <div>

              <h2 className="text-xl font-bold text-slate-900">
                {milestone.title}
              </h2>

              <p className="mt-2 text-slate-500">
                {milestone.description ||
                  "No description provided."}
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowQuizModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition shadow-sm"
              title="Take interactive AI quiz for this milestone"
            >
              <Brain size={14} />
              Quiz Me
            </button>

            {getStatusBadge()}

            <button
              type="button"
              onClick={() =>
                setShowEditForm(true)
              }
              disabled={updating}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
              title="Edit milestone"
            >
              <Pencil size={17} />
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={updating}
              className="rounded-xl border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
              title="Delete milestone"
            >
              <Trash2 size={17} />
            </button>

          </div>

        </div>

        {/* Quiz Modal */}
        {showQuizModal && (
          <QuizModal
            goalId={goalId}
            milestone={milestone}
            onClose={() => setShowQuizModal(false)}
          />
        )}


        {/* Progress */}

        {milestone.status !== "locked" && (
          <div className="mt-6">

            <div className="mb-2 flex justify-between text-sm">

              <span className="text-slate-600">
                Progress
              </span>

              <span className="font-semibold">
                {milestone.progress}%
              </span>

            </div>

            <div className="h-2 rounded-full bg-slate-200">

              <div
                className={`h-2 rounded-full ${
                  milestone.status === "completed"
                    ? "bg-green-500"
                    : "bg-blue-600"
                }`}
                style={{
                  width: `${milestone.progress}%`,
                }}
              />

            </div>

          </div>
        )}

        {/* Week */}

        <div className="mt-6 flex items-center gap-2 text-slate-500">

          <CalendarDays size={16} />

          Week {milestone.weekNumber}

        </div>

        {/* Expand */}

        <button
          type="button"
          onClick={() =>
            setExpanded(!expanded)
          }
          className="mt-6 flex items-center gap-2 text-blue-600 font-semibold"
        >
          {expanded ? (
            <>
              Hide Details
              <ChevronUp size={18} />
            </>
          ) : (
            <>
              View Details
              <ChevronDown size={18} />
            </>
          )}
        </button>

        {/* Details */}

        {expanded && (
          <div className="mt-6 rounded-2xl bg-slate-50 p-5">

            <h3 className="font-semibold mb-3">
              Milestone Details
            </h3>

            <div className="space-y-3 text-sm text-slate-600">

              <div>
                <span className="font-semibold text-slate-700">
                  Week:
                </span>{" "}
                {milestone.weekNumber}
              </div>

              <div>
                <span className="font-semibold text-slate-700">
                  Status:
                </span>{" "}
                {milestone.status}
              </div>

              <div>
                <span className="font-semibold text-slate-700">
                  Description:
                </span>{" "}
                {milestone.description ||
                  "No description provided."}
              </div>

            </div>

            {milestone.status === "current" && (
              <button
                type="button"
                className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
              >
                Continue Learning
                <ArrowRight size={18} />
              </button>
            )}

          </div>
        )}

      </div>

      {/* ==============================
          EDIT MODAL
      ============================== */}

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Edit Milestone
              </h2>

              <button
                type="button"
                onClick={() =>
                  setShowEditForm(false)
                }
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
                  Milestone Title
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

              {/* Week Number */}

              <div>

                <label className="text-sm font-semibold text-slate-700">
                  Week Number
                </label>

                <input
                  type="number"
                  name="weekNumber"
                  min="1"
                  value={formData.weekNumber}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />

              </div>

              {/* Buttons */}

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() =>
                    setShowEditForm(false)
                  }
                  className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updating}
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {updating
                    ? "Saving..."
                    : "Save Changes"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </>
  );
}

export default MilestoneCard;