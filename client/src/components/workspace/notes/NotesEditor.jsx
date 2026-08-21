import { useState } from "react";
import NotesToolbar from "./NotesToolbar";

function NotesEditor() {
  const [content, setContent] = useState(
`# Binary Search

## Key Points

• Divide search space into half

• Time Complexity : O(log n)

• Works only on sorted arrays

## Practice Problems

- LeetCode 704
- LeetCode 35
- LeetCode 34

## Revision Notes

Remember to always calculate mid as

mid = low + (high-low)/2
`
  );

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <NotesToolbar />

      <div className="p-6">

        <input
          type="text"
          value="Binary Search Notes"
          className="mb-6 w-full border-none text-3xl font-bold outline-none"
          readOnly
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[500px] w-full resize-none border-none outline-none text-slate-700 leading-8"
        />

      </div>

      <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 text-sm text-slate-500">

        <span>
          Last Saved : Just now
        </span>

        <span>
          Auto Save Enabled
        </span>

      </div>

    </section>
  );
}

export default NotesEditor;