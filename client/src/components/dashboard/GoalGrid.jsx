import { useNavigate } from "react-router-dom";


import GoalCard from "./GoalCard";
import EmptyGoals from "./EmptyGoals";

function GoalGrid({goals, loading}) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="rounded-[28px] bg-white p-10 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-700">
          Loading your learning goals...
        </h2>

        <p className="mt-3 text-slate-500">
          Please wait a moment.
        </p>
      </div>
    );
  }

  if (goals.length === 0) {
    return <EmptyGoals />;
  }

  return (
    <section>

      <div className="mb-5 flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold text-blue-600">
            Active Goals
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Your Learning Sprints
          </h2>

        </div>

        <button
          onClick={() => navigate("/goal-wizard")}
          className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold transition hover:border-blue-300 hover:text-blue-600"
        >
          View All
        </button>

      </div>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">

        {goals.map((goal) => (
          <GoalCard
            key={goal._id}
            goal={goal}
          />
        ))}

      </div>

    </section>
  );
}

export default GoalGrid;