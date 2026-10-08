import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Star,
  Target,
  CheckCircle2,
} from "lucide-react";
import API from "../../../services/api";

function NextMilestoneCard({ goal, setActiveTab }) {
  const [milestone, setMilestone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allCompleted, setAllCompleted] = useState(false);

  useEffect(() => {
    if (!goal?._id) {
      setLoading(false);
      return;
    }

    const fetchNextMilestone = async () => {
      try {
        setLoading(true);
        const roadmapRes = await API.get(`/roadmaps/goal/${goal._id}`);
        const roadmap = roadmapRes.data.roadmap;

        if (roadmap?._id) {
          const milestonesRes = await API.get(`/milestones/roadmap/${roadmap._id}`);
          const milestones = milestonesRes.data.milestones || [];

          // Find first incomplete milestone
          const next = milestones.find((m) => !m.completed);
          if (next) {
            setMilestone(next);
            setAllCompleted(false);
          } else if (milestones.length > 0) {
            setMilestone(milestones[milestones.length - 1]);
            setAllCompleted(true);
          } else {
            setMilestone(null);
          }
        }
      } catch (err) {
        console.error("Failed to fetch next milestone:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNextMilestone().finally(() => setLoading(false));
  }, [goal?._id]);

  if (loading) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-7 text-center text-slate-400">
        Loading next milestone...
      </section>
    );
  }

  if (!milestone) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Target size={28} />
        </div>
        <h3 className="mt-3 text-lg font-bold text-slate-900">No Roadmap Yet</h3>
        <p className="mt-1 text-sm text-slate-500">
          Generate an AI roadmap to unlock personalized milestone tracking.
        </p>
        <button
          onClick={() => setActiveTab && setActiveTab("roadmap")}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition"
        >
          Generate Roadmap <ArrowRight size={16} />
        </button>
      </section>
    );
  }

  // Parse topics from milestone description
  const topics = milestone.description
    ? milestone.description.split(/[\n,.]+/).filter((t) => t.trim().length > 3).slice(0, 4)
    : [milestone.title];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-7 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
              {allCompleted ? "Roadmap Complete" : `Milestone Week ${milestone.targetWeek || milestone.weekNumber || 1}`}
            </p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              {milestone.title}
            </h2>
            <p className="mt-2 text-sm text-blue-100 max-w-xl">
              {milestone.description || "Focus on mastering these core concepts for your learning target."}
            </p>
          </div>

          <div className="hidden rounded-2xl bg-white/20 p-4 backdrop-blur-sm sm:block">
            {allCompleted ? <CheckCircle2 size={36} /> : <Target size={36} />}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-7">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-5">
            <BookOpen className="text-blue-600" size={22} />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Level</p>
            <h3 className="mt-1 font-bold text-lg text-slate-900">{goal?.currentLevel || "Beginner"}</h3>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <Clock3 className="text-green-600" size={22} />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Daily Study</p>
            <h3 className="mt-1 font-bold text-lg text-slate-900">{goal?.dailyStudyHours || 2} Hours/Day</h3>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <Star className="text-yellow-500" size={22} />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</p>
            <h3 className="mt-1 font-bold text-lg text-slate-900">
              {allCompleted ? "100% Completed" : milestone.completed ? "Completed" : "In Progress"}
            </h3>
          </div>
        </div>

        {/* Topics */}
        {topics.length > 0 && (
          <div className="mt-8">
            <h3 className="text-base font-bold text-slate-900">Key Focus Topics</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {topics.map((topic, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-3.5 text-sm font-medium text-slate-800"
                >
                  <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  <span className="line-clamp-1">{topic.trim()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => setActiveTab && setActiveTab("roadmap")}
            className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-white font-semibold transition hover:bg-blue-700 shadow-md shadow-blue-500/20"
          >
            {allCompleted ? "View Full Roadmap" : "Continue Roadmap"}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default NextMilestoneCard;