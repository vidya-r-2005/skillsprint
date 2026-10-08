import { MessageSquare, Sparkles } from "lucide-react";

function EmptyChat({ onSelectPrompt }) {
  const starterPrompts = [
    "What should I focus on today?",
    "Explain my current milestone.",
    "Help me with my next task.",
    "Am I on track with my goal?",
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
        <MessageSquare className="text-blue-600" size={30} />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-800">
        Start a Conversation with AI Mentor
      </h2>

      <p className="mt-3 text-slate-500 max-w-lg text-sm md:text-base">
        Ask your AI Mentor anything about your goal. Get explanations for technical concepts, study recommendations, or tailored guidance based on your progress.
      </p>

      {/* Starter Prompts */}
      <div className="mt-8 w-full max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center justify-center gap-1">
          <Sparkles size={14} className="text-blue-600" /> Suggested Questions
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onSelectPrompt && onSelectPrompt(prompt)}
              className="text-left p-4 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-blue-50/70 hover:border-blue-300 text-sm font-medium text-slate-700 hover:text-blue-700 transition shadow-sm flex items-center justify-between group"
            >
              <span>{prompt}</span>
              <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EmptyChat;