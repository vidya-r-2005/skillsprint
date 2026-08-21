import {
  ArrowLeft,
  Sparkles,
  Calendar,
  Clock3,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function WorkspaceHeader({
  goal
}) {
  const navigate = useNavigate();

  const progress = goal.progress ?? 0;


  return (
    <section className="bg-white rounded-[28px] border border-slate-200 shadow-sm">

      {/* ================= TOP ================= */}

      <div className="px-8 pt-7 pb-6">

        <div className="flex justify-between items-start">

          {/* Left */}

          <div>

            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition"
            >
              <ArrowLeft size={18} />

              Dashboard
            </button>

            <div className="mt-4 flex items-center gap-2">

              <Sparkles
                size={16}
                className="text-blue-600"
              />

              <span className="text-sm font-semibold text-blue-600">

                Goal Workspace

              </span>

            </div>

            <h1 className="mt-2 text-4xl font-bold">

              {goal.title}

            </h1>

            <p className="mt-2 text-slate-500">

              {goal.goalType} • {goal.currentLevel}

            </p>

          </div>

          {/* Right */}

          <div className="flex gap-4">

            <div className="rounded-2xl bg-slate-100 px-5 py-4">

              <p className="text-xs uppercase text-slate-500">

                Progress

              </p>

              <h3 className="mt-1 text-3xl font-bold text-blue-600">

                {progress}%

              </h3>

            </div>

            <div className="rounded-2xl bg-slate-100 px-5 py-4">

              <p className="text-xs uppercase text-slate-500">

                Daily

              </p>

              <h3 className="mt-1 flex items-center gap-2 font-semibold">

                <Clock3 size={16} />

                {goal.dailyStudyHours} hrs

              </h3>

            </div>

            <div className="rounded-2xl bg-slate-100 px-5 py-4">

              <p className="text-xs uppercase text-slate-500">

                Target

              </p>

              <h3 className="mt-1 flex items-center gap-2 font-semibold">

                <Calendar size={16} />

                {new Date(goal.targetDate).toLocaleDateString()}

              </h3>

            </div>

          </div>

        </div>

        {/* AI Summary */}

        <div className="mt-6 rounded-2xl bg-blue-50 border border-blue-100 p-5">

          <h3 className="font-semibold text-blue-700">

            🧠 AI Summary

          </h3>

          <p className="mt-2 text-slate-600">

            You're progressing well. Stay consistent and complete today's
            tasks to remain on schedule.

          </p>

        </div>

      </div>

      

    </section>
  );
}

export default WorkspaceHeader;