import { Sparkles, Trash2 } from "lucide-react";

function AIHeader({ onClearHistory, hasHistory }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles size={20} />
          <span className="font-semibold text-sm uppercase tracking-wide">
            AI Mentor
          </span>
        </div>

        <h1 className="mt-2 text-2xl md:text-3xl font-bold text-slate-800">
          Your Personal Learning Coach
        </h1>

        <p className="mt-1 text-slate-500 text-sm md:text-base">
          Get explanations, tailored study advice, and next-step recommendations based on your goal & progress.
        </p>
      </div>

      {hasHistory && (
        <button
          type="button"
          onClick={onClearHistory}
          className="flex items-center gap-2 border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 px-4 py-2.5 rounded-2xl hover:bg-red-50 transition text-sm font-semibold self-start sm:self-center"
          title="Clear conversation history"
        >
          <Trash2 size={16} />
          Clear Chat
        </button>
      )}
    </div>
  );
}

export default AIHeader;