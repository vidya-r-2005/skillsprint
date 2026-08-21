import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

function WelcomeSection() {
  const navigate = useNavigate();

  return (
    <section className="rounded-[28px] border border-white bg-white px-8 py-8 shadow-sm">

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        {/* Left */}

        <div>

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            🚀 Your Learning Journey
          </span>

          <h1 className="mt-5 text-4xl font-bold text-slate-900">
            Good Morning, Vidya 👋
          </h1>

          <p className="mt-3 max-w-xl text-lg leading-7 text-slate-500">
            Keep learning one sprint at a time.
            Every small step today brings you closer
            to mastering your goals.
          </p>

        </div>

        {/* Right */}

        <button
          onClick={() => navigate("/goal-wizard")}
          className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
        >
          <Plus size={20} />
          Create New Goal
        </button>

      </div>

    </section>
  );
}

export default WelcomeSection;