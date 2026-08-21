import {
  CheckCircle2,
  Circle,
  Lock,
  ChevronDown,
  ChevronUp,
  Clock3,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";

function MilestoneCard({ milestone }) {
  const [expanded, setExpanded] = useState(false);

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

  return (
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

          {getStatusIcon()}

          <div>

            <h2 className="text-xl font-bold">
              {milestone.title}
            </h2>

            <p className="mt-2 text-slate-500">
              {milestone.description}
            </p>

          </div>

        </div>

        {getStatusBadge()}

      </div>

      {/* Progress */}

      {milestone.status !== "locked" && (

        <div className="mt-6">

          <div className="mb-2 flex justify-between text-sm">

            <span>Progress</span>

            <span>{milestone.progress}%</span>

          </div>

          <div className="h-2 rounded-full bg-slate-200">

            <div
              className="h-2 rounded-full bg-blue-600"
              style={{
                width: `${milestone.progress}%`,
              }}
            />

          </div>

        </div>

      )}

      {/* Duration */}

      <div className="mt-6 flex items-center gap-2 text-slate-500">

        <Clock3 size={16} />

        {milestone.duration}

      </div>

      {/* Expand Button */}

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-6 flex items-center gap-2 text-blue-600 font-semibold"
      >
        {expanded ? (
          <>
            Hide Topics
            <ChevronUp size={18} />
          </>
        ) : (
          <>
            View Topics
            <ChevronDown size={18} />
          </>
        )}
      </button>

      {/* Topics */}

      {expanded && (

        <div className="mt-6 rounded-2xl bg-slate-50 p-5">

          <h3 className="font-semibold mb-4">
            Topics Covered
          </h3>

          <div className="space-y-3">

            {milestone.topics.map((topic) => (

              <div
                key={topic}
                className="flex items-center gap-3"
              >
                <div className="h-2 w-2 rounded-full bg-blue-600" />

                <span>{topic}</span>

              </div>

            ))}

          </div>

          {milestone.status === "current" && (

            <button className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700">

              Continue Learning

              <ArrowRight size={18} />

            </button>

          )}

        </div>

      )}

    </div>
  );
}

export default MilestoneCard;