import {
  Bold,
  Italic,
  List,
  Code,
  Save,
  Trash2,
  Sparkles,
  Layers,
} from "lucide-react";

function NotesToolbar({
  onSave,
  onDelete,
  onSummarize,
  onFlashcards,
  saving,
  summarizing,
  generatingCards,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-3xl border-b border-slate-200 bg-slate-50 px-5 py-3">

      <div className="flex items-center gap-2">

        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-white"
          title="Bold"
        >
          <Bold size={18} />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-white"
          title="Italic"
        >
          <Italic size={18} />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-white"
          title="List"
        >
          <List size={18} />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 hover:bg-white"
          title="Code"
        >
          <Code size={18} />
        </button>

        <div className="h-5 w-[1px] bg-slate-300 mx-1" />

        {/* AI Action Buttons */}
        <button
          type="button"
          onClick={onSummarize}
          disabled={summarizing || saving}
          className="flex items-center gap-1.5 rounded-xl bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-700 transition hover:bg-purple-200 disabled:opacity-50"
          title="Summarize Note with Gemini AI"
        >
          <Sparkles size={15} className={summarizing ? "animate-spin" : ""} />
          {summarizing ? "Summarizing..." : "✨ AI Summarize"}
        </button>

        <button
          type="button"
          onClick={onFlashcards}
          disabled={generatingCards || saving}
          className="flex items-center gap-1.5 rounded-xl bg-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-200 disabled:opacity-50"
          title="Generate Flashcards with AI"
        >
          <Layers size={15} className={generatingCards ? "animate-spin" : ""} />
          {generatingCards ? "Generating..." : "🎴 AI Flashcards"}
        </button>

      </div>

      <div className="flex items-center gap-3">

        <button
          type="button"
          onClick={onDelete}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
        >
          <Trash2 size={18} />
          Delete
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save"}
        </button>

      </div>

    </div>
  );
}

export default NotesToolbar;