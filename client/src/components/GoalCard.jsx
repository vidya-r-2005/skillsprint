import { useNavigate } from "react-router-dom";

function GoalCard({ goal }) {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">

      <div className="flex justify-between items-start">

        <div>
          <h2 className="text-2xl font-bold text-white">
            🎯 {goal.title}
          </h2>

          <p className="text-slate-400 mt-1">
            {goal.category}
          </p>

          <p className="text-slate-500 text-sm mt-2">
            Target:{" "}
            {new Date(goal.targetDate).toLocaleDateString()}
          </p>
        </div>

        <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
          {goal.goalType}
        </span>

      </div>

      {/* Progress */}

      <div className="mt-6">

        <div className="flex justify-between mb-2">
          <span>Progress</span>
          <span>{goal.progress}%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">

          <div
            className="bg-green-500 h-3 rounded-full"
            style={{
              width: `${goal.progress}%`,
            }}
          ></div>

        </div>

      </div>

      <button
        onClick={() => navigate(`/goal/${goal._id}`)}
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold"
      >
        Continue →
      </button>

    </div>
  );
}

export default GoalCard;