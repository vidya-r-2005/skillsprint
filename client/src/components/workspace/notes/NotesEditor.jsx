import { useEffect, useState } from "react";
import API from "../../../services/api";
import NotesToolbar from "./NotesToolbar";

function NotesEditor({ note, onRefresh }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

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
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <NotesToolbar
        onSave={handleSave}
        onDelete={handleDelete}
        saving={saving}
      />

      <div className="p-6">

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-6 w-full border-none text-3xl font-bold outline-none"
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
          Manual Save
        </span>

        <span>
          Changes are saved when you click Save
        </span>

      </div>

    </section>
  );
}

export default NotesEditor;