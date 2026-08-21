import { Search, FileText } from "lucide-react";
import { useState } from "react";

function NotesSidebar() {
  const [selected, setSelected] = useState(1);

  const notes = [
    {
      id: 1,
      title: "Binary Search",
      updated: "Today",
    },
    {
      id: 2,
      title: "Arrays",
      updated: "Yesterday",
    },
    {
      id: 3,
      title: "Sliding Window",
      updated: "2 days ago",
    },
    {
      id: 4,
      title: "Trees",
      updated: "Last week",
    },
  ];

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
          className="w-full rounded-2xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
        />

      </div>

      <div className="mt-6 space-y-3">

        {notes.map((note) => (

          <button
            key={note.id}
            onClick={() => setSelected(note.id)}
            className={`w-full rounded-2xl p-4 text-left transition ${
              selected === note.id
                ? "bg-blue-50 border border-blue-200"
                : "hover:bg-slate-50 border border-transparent"
            }`}
          >

            <div className="flex items-center gap-3">

              <FileText
                size={18}
                className="text-blue-600"
              />

              <div>

                <h3 className="font-semibold">
                  {note.title}
                </h3>

                <p className="text-sm text-slate-500">
                  Updated {note.updated}
                </p>

              </div>

            </div>

          </button>

        ))}

      </div>

    </aside>
  );
}

export default NotesSidebar;