import { Map, Sparkles, Plus } from "lucide-react";

function RoadmapHeader({ goal, onAddMilestone }) {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <div className="flex items-center gap-2">
            <Sparkles size={18} />

            <span className="text-sm font-semibold uppercase tracking-wider">
              AI Generated Roadmap
            </span>
          </div>

          <h1 className="mt-3 text-4xl font-bold">
            {goal?.title}
          </h1>

          <p className="mt-3 text-blue-100">
            Follow your personalized learning path and unlock new milestones.
          </p>

          <button
            type="button"
            onClick={onAddMilestone}
            className="mt-6 flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            <Plus size={18} />
            Add Milestone
          </button>

        </div>

        <div className="rounded-full bg-white/20 p-6">
          <Map size={42} />
        </div>

      </div>

    </section>
  );
}

export default RoadmapHeader;