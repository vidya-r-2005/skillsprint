import {
  Bold,
  Italic,
  List,
  Code,
  Save,
  Trash2,
} from "lucide-react";

function NotesToolbar({
  onSave,
  onDelete,
  saving,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between rounded-t-3xl border-b border-slate-200 bg-slate-50 px-5 py-3">

      <div className="flex gap-2">

        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white"
          title="Bold"
        >
          <Bold size={18} />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white"
          title="Italic"
        >
          <Italic size={18} />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white"
          title="List"
        >
          <List size={18} />
        </button>

        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white"
          title="Code"
        >
          <Code size={18} />
        </button>

      </div>

      <div className="flex items-center gap-3">

        <button
          type="button"
          onClick={onDelete}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
        >
          <Trash2 size={18} />
          Delete
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save"}
        </button>

      </div>

    </div>
  );
}

export default NotesToolbar;