import { NotebookPen, Plus } from "lucide-react";

function NotesHeader() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <div className="flex items-center gap-2">

            <NotebookPen
              size={22}
              className="text-blue-600"
            />

            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Notes Workspace
            </span>

          </div>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Learning Notes
          </h1>

          <p className="mt-2 text-slate-500">
            Capture concepts, revision points and important ideas while studying.
          </p>

        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">

          <Plus size={18} />

          New Note

        </button>

      </div>

    </section>
  );
}

export default NotesHeader;