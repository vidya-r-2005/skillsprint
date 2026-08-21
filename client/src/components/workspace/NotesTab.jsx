import NotesHeader from "./notes/NotesHeader";
import NotesSidebar from "./notes/NotesSidebar";
import NotesEditor from "./notes/NotesEditor";

function NotesTab() {
  return (
    <div className="space-y-6">

      <NotesHeader />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">

        <NotesSidebar />

        <NotesEditor />

      </div>

    </div>
  );
}

export default NotesTab;