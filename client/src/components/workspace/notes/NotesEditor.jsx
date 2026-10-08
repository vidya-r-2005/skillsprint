import { useEffect, useState } from "react";
import API from "../../../services/api";
import NotesToolbar from "./NotesToolbar";
import NoteSummaryModal from "./NoteSummaryModal";
import FlashcardModal from "./FlashcardModal";

function NotesEditor({ note, onRefresh }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  // AI Summarize State
  const [summarizing, setSummarizing] = useState(false);
  const [summaryData, setSummaryData] = useState(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // AI Flashcards State
  const [generatingCards, setGeneratingCards] = useState(false);
  const [flashcards, setFlashcards] = useState([]);
  const [showFlashcardsModal, setShowFlashcardsModal] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title || "");
      setContent(note.content || "");
    } else {
      setTitle("");
      setContent("");
    }
  }, [note]);

  const handleSave = async () => {
    if (!note?._id) {
      alert("Please select a note first.");
      return;
    }

    if (!title.trim()) {
      alert("Please enter a note title.");
      return;
    }

    try {
      setSaving(true);

      await API.put(`/notes/${note._id}`, {
        title: title.trim(),
        content,
        tags: note.tags || [],
      });

      await onRefresh();

      alert("Note saved successfully.");
    } catch (error) {
      console.error("Failed to save note:", error);

      alert(
        error.response?.data?.message ||
        "Failed to save note."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!note?._id) {
      alert("Please select a note first.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    try {
      setSaving(true);

      await API.delete(`/notes/${note._id}`);

      await onRefresh();
    } catch (error) {
      console.error("Failed to delete note:", error);

      alert(
        error.response?.data?.message ||
        "Failed to delete note."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSummarize = async () => {
    if (!content || !content.trim()) {
      alert("Please enter some note content to summarize.");
      return;
    }

    try {
      setSummarizing(true);
      const res = await API.post("/ai/summarize-note", {
        title,
        content,
      });

      if (res.data?.summary) {
        setSummaryData(res.data.summary);
        setShowSummaryModal(true);
      }
    } catch (err) {
      console.error("Summarize Note Error:", err);
      alert(err.response?.data?.message || "Failed to generate note summary.");
    } finally {
      setSummarizing(false);
    }
  };

  const handleGenerateFlashcards = async () => {
    if (!content || !content.trim()) {
      alert("Please enter some note content to generate flashcards.");
      return;
    }

    try {
      setGeneratingCards(true);
      const res = await API.post("/ai/generate-flashcards", {
        title,
        content,
      });

      if (res.data?.flashcards && res.data.flashcards.length > 0) {
        setFlashcards(res.data.flashcards);
        setShowFlashcardsModal(true);
      } else {
        alert("No flashcards could be generated from this note.");
      }
    } catch (err) {
      console.error("Flashcard Generation Error:", err);
      alert(err.response?.data?.message || "Failed to generate flashcards.");
    } finally {
      setGeneratingCards(false);
    }
  };

  const handleAppendSummaryToNote = () => {
    if (!summaryData) return;
    const summaryText = `\n\n--- AI SUMMARY ---\nOverview: ${summaryData.overview}\n\nKey Takeaways:\n${summaryData.keyTakeaways?.map(t => `- ${t}`).join("\n")}`;
    setContent((prev) => prev + summaryText);
    setShowSummaryModal(false);
  };

  if (!note) {
    return (
      <section className="flex min-h-[590px] items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-700">
            No note selected
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Create a new note to start writing.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

        <NotesToolbar
          onSave={handleSave}
          onDelete={handleDelete}
          onSummarize={handleSummarize}
          onFlashcards={handleGenerateFlashcards}
          saving={saving}
          summarizing={summarizing}
          generatingCards={generatingCards}
        />

        <div className="p-6">

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-6 w-full border-none text-3xl font-bold outline-none text-slate-900"
            placeholder="Note title"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[500px] w-full resize-none border-none outline-none text-slate-700 leading-8"
            placeholder="Start writing your notes..."
          />

        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 text-sm text-slate-500">

          <span>
            AI Powered Note Assistant Active
          </span>

          <span>
            Click Save to persist changes
          </span>

        </div>

      </section>

      {/* AI Summary Modal */}
      <NoteSummaryModal
        isOpen={showSummaryModal}
        onClose={() => setShowSummaryModal(false)}
        summaryData={summaryData}
        onAppendToNote={handleAppendSummaryToNote}
      />

      {/* AI Flashcards Modal */}
      <FlashcardModal
        isOpen={showFlashcardsModal}
        onClose={() => setShowFlashcardsModal(false)}
        flashcards={flashcards}
      />
    </>
  );
}

export default NotesEditor;