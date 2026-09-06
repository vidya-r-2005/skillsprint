import { Search, FileText } from "lucide-react";
import { useState } from "react";

function NotesSidebar({
  notes,
  selectedNoteId,
  setSelectedNoteId,
}) {
  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter((note) =>
    note.title
      ?.toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
        />

      </div>

      <div className="mt-6 space-y-3">

        {filteredNotes.length === 0 ? (
          <div className="rounded-2xl bg-slate-50 p-5 text-center">
            <p className="text-sm font-medium text-slate-600">
              No notes found
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Create a note to get started.
            </p>
          </div>
        ) : (
          filteredNotes.map((note) => (

            <button
              key={note._id}
              type="button"
              onClick={() => setSelectedNoteId(note._id)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                selectedNoteId === note._id
                  ? "border-blue-200 bg-blue-50"
                  : "border-transparent hover:bg-slate-50"
              }`}
            >

              <div className="flex items-center gap-3">

                <FileText
                  size={18}
                  className="text-blue-600"
                />

                <div className="min-w-0">

                  <h3 className="truncate font-semibold text-slate-900">
                    {note.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    Updated{" "}
                    {new Date(note.updatedAt).toLocaleDateString()}
                  </p>

                </div>

              </div>

            </button>

          ))
        )}

      </div>

    </aside>
  );
}

export default NotesSidebar;