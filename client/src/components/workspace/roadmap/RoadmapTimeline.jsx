import { useEffect, useState } from "react";

import API from "../../../services/api";

import MilestoneCard from "./MilestoneCard";

function RoadmapTimeline({
  goal,
  showMilestoneForm,
  setShowMilestoneForm,
}) {
  const [roadmap, setRoadmap] = useState(null);
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [milestoneData, setMilestoneData] = useState({
    title: "",
    description: "",
    weekNumber: 1,
  });

  // ==============================
  // Fetch Roadmap + Milestones
  // ==============================

  const fetchRoadmap = async () => {
    if (!goal?._id) {
      setError("Goal ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Get roadmap for this goal
      const roadmapResponse = await API.get(
        `/roadmaps/goal/${goal._id}`
      );

      const roadmapData =
        roadmapResponse.data.roadmap;

      setRoadmap(roadmapData);

      // Get milestones for this roadmap
      const milestoneResponse = await API.get(
        `/milestones/roadmap/${roadmapData._id}`
      );

      setMilestones(
        milestoneResponse.data.milestones || []
      );

    } catch (error) {
      console.error(
        "Failed to fetch roadmap:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Failed to load roadmap."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, [goal?._id]);

  // ==============================
  // Create Milestone
  // ==============================

  const handleCreateMilestone = async (e) => {
    e.preventDefault();

    if (!roadmap?._id) {
      alert("Roadmap ID is missing.");
      return;
    }

    if (!milestoneData.title.trim()) {
      alert("Please enter a milestone title.");
      return;
    }

    try {
      await API.post("/milestones", {
        roadmapId: roadmap._id,
        title: milestoneData.title,
        description: milestoneData.description,
        weekNumber: Number(
          milestoneData.weekNumber
        ),
      });

      // Reset form
      setMilestoneData({
        title: "",
        description: "",
        weekNumber: 1,
      });

      // Close modal
      setShowMilestoneForm(false);

      // Refresh roadmap and milestones
      await fetchRoadmap();

    } catch (error) {
      console.error(
        "Failed to create milestone:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to create milestone."
      );
    }
  };

  // ==============================
  // Loading
  // ==============================

  if (loading) {
    return (
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8">

        <div className="py-10 text-center">

          <p className="text-slate-500">
            Loading your learning roadmap...
          </p>

        </div>

      </section>
    );
  }

  // ==============================
  // Error
  // ==============================

  if (error) {
    return (
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8">

        <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-center">

          <h3 className="font-semibold text-red-700">
            Failed to load roadmap
          </h3>

          <p className="mt-2 text-red-600">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchRoadmap}
            className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-white hover:bg-red-700"
          >
            Try Again
          </button>

        </div>

      </section>
    );
  }

  // ==============================
  // ==============================
  // Generate AI Roadmap
  // ==============================

  const handleGenerateAIRoadmap = async () => {
    if (!goal?._id) return;
    try {
      setLoading(true);
      setError("");
      await API.post("/ai/generate-roadmap", { goalId: goal._id });
      await fetchRoadmap();
    } catch (err) {
      console.error("Failed to generate AI roadmap:", err);
      setError(
        err.response?.data?.message ||
        "Failed to generate AI roadmap. Please try again."
      );
      setLoading(false);
    }
  };

  // ==============================
  // No Roadmap
  // ==============================

  if (!roadmap) {
    return (
      <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8">

        <div className="py-10 text-center max-w-md mx-auto">

          <div className="mx-auto w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-3xl mb-4">
            🗺️
          </div>

          <h3 className="text-xl font-semibold text-slate-800">
            No roadmap found
          </h3>

          <p className="mt-2 text-slate-500 text-sm">
            A roadmap has not been created for this goal yet. Generate an AI-powered roadmap complete with milestones and daily tasks.
          </p>

          <button
            type="button"
            onClick={handleGenerateAIRoadmap}
            className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-md hover:from-blue-700 hover:to-indigo-700 transition"
          >
            ✨ Generate AI Roadmap
          </button>

        </div>

      </section>
    );
  }


  // ==============================
  // Roadmap Timeline
  // ==============================

  return (
    <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8">

      {/* Roadmap Heading */}

      <div className="mb-8">

        <h2 className="text-2xl font-bold">
          {roadmap.title || "Learning Journey"}
        </h2>

        <p className="mt-2 text-slate-500">
          {roadmap.description ||
            "Complete each milestone to progress through your learning journey."}
        </p>

      </div>

      {/* Milestones */}

      {milestones.length === 0 ? (

        <div className="rounded-2xl bg-slate-50 p-8 text-center">

          <h3 className="font-semibold text-slate-700">
            No milestones yet
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Add milestones to build your learning roadmap.
          </p>

        </div>

      ) : (

        <div className="relative">

          {milestones.map((milestone, index) => {

            const isCompleted =
              milestone.completed;

            const firstIncompleteIndex =
              milestones.findIndex(
                (item) => !item.completed
              );

            const isCurrent =
              !isCompleted &&
              index === firstIncompleteIndex;

            return (
              <div
                key={milestone._id}
                className="relative flex gap-8"
              >

                {/* Timeline */}

                <div className="flex flex-col items-center">

                  <div
                    className={`h-5 w-5 rounded-full border-4 ${
                      isCompleted
                        ? "bg-green-500 border-green-500"
                        : isCurrent
                        ? "bg-blue-600 border-blue-600"
                        : "bg-slate-300 border-slate-300"
                    }`}
                  />

                  {index !==
                    milestones.length - 1 && (
                    <div
                      className={`w-1 flex-1 min-h-[140px] ${
                        isCompleted
                          ? "bg-green-400"
                          : "bg-slate-200"
                      }`}
                    />
                  )}

                </div>

                {/* Milestone Card */}

                <div className="flex-1 pb-10">

                  <MilestoneCard
                    goalId={goal._id}
                    milestone={{
                      ...milestone,
                      status: isCompleted
                        ? "completed"
                        : isCurrent
                        ? "current"
                        : "locked",
                      progress: isCompleted
                        ? 100
                        : 0,
                    }}
                    onRefresh={fetchRoadmap}
                  />


                </div>

              </div>
            );
          })}

        </div>

      )}

      {/* ==============================
          ADD MILESTONE MODAL
      ============================== */}

      {showMilestoneForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">

            <div className="flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                Add Milestone
              </h2>

              <button
                type="button"
                onClick={() =>
                  setShowMilestoneForm(false)
                }
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleCreateMilestone}
              className="mt-6 space-y-5"
            >

              {/* Title */}

              <div>

                <label className="text-sm font-semibold text-slate-700">
                  Milestone Title
                </label>

                <input
                  type="text"
                  value={milestoneData.title}
                  onChange={(e) =>
                    setMilestoneData({
                      ...milestoneData,
                      title: e.target.value,
                    })
                  }
                  placeholder="e.g. Learn JavaScript Functions"
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />

              </div>

              {/* Description */}

              <div>

                <label className="text-sm font-semibold text-slate-700">
                  Description
                </label>

                <textarea
                  value={
                    milestoneData.description
                  }
                  onChange={(e) =>
                    setMilestoneData({
                      ...milestoneData,
                      description:
                        e.target.value,
                    })
                  }
                  placeholder="Describe what should be learned..."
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
                  min="1"
                  value={
                    milestoneData.weekNumber
                  }
                  onChange={(e) =>
                    setMilestoneData({
                      ...milestoneData,
                      weekNumber:
                        e.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />

              </div>

              {/* Buttons */}

              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={() =>
                    setShowMilestoneForm(false)
                  }
                  className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Create Milestone
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </section>
  );
}

export default RoadmapTimeline;