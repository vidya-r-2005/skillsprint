import { useEffect, useState } from "react";
import API from "../../services/api";

import NotesHeader from "./notes/NotesHeader";
import NotesSidebar from "./notes/NotesSidebar";
import NotesEditor from "./notes/NotesEditor";

function NotesTab({ goal }) {
  const [notes, setNotes] = useState([]);
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    if (!goal?._id) {
      setError("Goal ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await API.get(
        `/notes/goal/${goal._id}`
      );

      const fetchedNotes = res.data.notes || [];

      setNotes(fetchedNotes);

      if (fetchedNotes.length === 0) {
        setSelectedNoteId(null);
      } else {
        const selectedStillExists = fetchedNotes.some(
          (note) => note._id === selectedNoteId
        );

        if (!selectedStillExists) {
          setSelectedNoteId(fetchedNotes[0]._id);
        }
      }
    } catch (error) {
      console.error("Failed to fetch notes:", error);

      setError(
        error.response?.data?.message ||
        error.message ||
        "Failed to load notes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [goal?._id]);

  const selectedNote = notes.find(
    (note) => note._id === selectedNoteId
  );

  return (
    <div className="space-y-6">

      <NotesHeader
        goal={goal}
        onRefresh={fetchNotes}
      />
      {loading && (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          Loading notes...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">

          <NotesSidebar
            notes={notes}
            selectedNoteId={selectedNoteId}
            setSelectedNoteId={setSelectedNoteId}
          />

          <NotesEditor
            note={selectedNote}
            onRefresh={fetchNotes}
          />

        </div>
      )}

    </div>
  );
}

export default NotesTab;