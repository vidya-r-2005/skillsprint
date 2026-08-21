import {
  CalendarDays,
  Clock3,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function GoalCard({ goal }) {
  const navigate = useNavigate();

  const progress = goal?.progress ?? 0;

  return (
    <div className="group rounded-[26px] border border-white bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Header */}
      <div className="flex items-start justify-between">

        <div className="flex gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <GraduationCap size={26} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {goal?.title || "Untitled Goal"}
            </h2>

            <span className="mt-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {goal?.goalType || "General"}
            </span>
          </div>

        </div>

      </div>

      {/* Progress */}

      <div className="mt-8">

        <div className="mb-2 flex justify-between">

          <span className="text-sm text-slate-500">
            Progress
          </span>

          <span className="font-semibold">
            {progress}%
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">

          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>

      {/* Details */}

      <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4">

        <div>

          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            Level
          </p>

          <p className="mt-1 font-semibold">
            {goal?.currentLevel || "Beginner"}
          </p>

        </div>

        <div>

          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            Target
          </p>

          <div className="mt-1 flex items-center gap-1">

            <CalendarDays size={14} />

            <span className="text-sm font-semibold">
              {goal?.targetDate
                ? new Date(goal.targetDate).toLocaleDateString()
                : "Not Set"}
            </span>

          </div>

        </div>

        <div>

          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            Daily
          </p>

          <div className="mt-1 flex items-center gap-1">

            <Clock3 size={14} />

            <span className="text-sm font-semibold">
              {goal?.dailyStudyHours ?? 0} hrs
            </span>

          </div>

        </div>

      </div>

      {/* AI Status */}

      <div className="mt-6 flex items-center justify-between rounded-2xl bg-blue-50 px-4 py-3">

        <div>

          <p className="text-sm font-semibold text-blue-700">
            🧠 AI Status
          </p>

          <p className="text-sm text-blue-600">
            You're on track to reach your goal.
          </p>

        </div>

      </div>

      {/* Continue Button */}

      <button
        onClick={() => navigate(`/goal/${goal?._id}`)}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-600"
      >
        Continue
        <ChevronRight size={18} />
      </button>

    </div>
  );
}

export default GoalCard;