import {
  Bold,
  Italic,
  List,
  Code,
  Save,
} from "lucide-react";

function NotesToolbar() {
  return (
    <div className="flex flex-wrap items-center justify-between rounded-t-3xl border-b border-slate-200 bg-slate-50 px-5 py-3">

      <div className="flex gap-2">

        <button className="rounded-lg p-2 hover:bg-white">
          <Bold size={18} />
        </button>

        <button className="rounded-lg p-2 hover:bg-white">
          <Italic size={18} />
        </button>

        <button className="rounded-lg p-2 hover:bg-white">
          <List size={18} />
        </button>

        <button className="rounded-lg p-2 hover:bg-white">
          <Code size={18} />
        </button>

      </div>

      <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">

        <Save size={18} />

        Save

      </button>

    </div>
  );
}

export default NotesToolbar;