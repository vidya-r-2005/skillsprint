import { Sparkles, Plus } from "lucide-react";

function AIHeader() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles size={20} />
          <span className="font-semibold text-sm uppercase tracking-wide">
            AI Mentor
          </span>
        </div>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Your Personal Learning Coach
        </h1>

        <p className="mt-2 text-slate-500">
          Ask questions, generate study plans, summarize notes, and receive
          personalized guidance based on your learning goal.
        </p>
      </div>

      <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-2xl hover:bg-blue-700 transition">
        <Plus size={18} />
        New Chat
      </button>
    </div>
  );
}

export default AIHeader;