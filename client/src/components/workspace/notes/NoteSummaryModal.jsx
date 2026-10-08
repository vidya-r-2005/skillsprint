import { Sparkles, X, Check, Copy } from "lucide-react";
import { useState } from "react";

function NoteSummaryModal({ isOpen, onClose, summaryData, onAppendToNote }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !summaryData) return null;

  const handleCopy = () => {
    const formatted = `### AI Summary Overview\n${summaryData.overview}\n\n### Key Takeaways\n${summaryData.keyTakeaways?.map(t => `- ${t}`).join('\n')}`;
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl rounded-3xl bg-white p-7 shadow-2xl border border-purple-100">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">AI Note Summary</h2>
              <p className="text-xs text-slate-500">Key concepts extracted by Gemini</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="mt-5 space-y-5 max-h-[60vh] overflow-y-auto pr-2">
          {/* Overview */}
          <div className="rounded-2xl bg-purple-50/60 p-4 border border-purple-100">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-800">
              Overview
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {summaryData.overview}
            </p>
          </div>

          {/* Key Takeaways */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-800 mb-3">
              Key Takeaways
            </h3>
            <ul className="space-y-2.5">
              {summaryData.keyTakeaways?.map((takeaway, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-100 text-sm text-slate-700"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-600 text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy Summary"}
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onAppendToNote}
              className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 shadow-md shadow-purple-500/20"
            >
              + Append to Note
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default NoteSummaryModal;
