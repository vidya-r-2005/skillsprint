import { NotebookPen } from "lucide-react";

function EmptyNotes() {
  return (
    <div className="flex h-[500px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white">

      <NotebookPen
        size={60}
        className="text-blue-500"
      />

      <h2 className="mt-6 text-2xl font-bold">
        No Notes Yet
      </h2>

      <p className="mt-3 text-slate-500">
        Create your first note and start documenting your learning.
      </p>

    </div>
  );
}

export default EmptyNotes;