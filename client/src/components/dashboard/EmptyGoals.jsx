import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

function EmptyGoals() {
  const navigate = useNavigate();

  return (
    <div className="rounded-[28px] bg-white p-16 text-center shadow-sm">

      <div className="text-6xl">
        🎯
      </div>

      <h2 className="mt-6 text-3xl font-bold">
        No Goals Yet
      </h2>

      <p className="mt-3 text-slate-500">
        Create your first learning sprint and
        start building your future today.
      </p>

      <button
        onClick={() => navigate("/goal-wizard")}
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        <Plus size={18} />

        Create Goal

      </button>

    </div>
  );
}

export default EmptyGoals;