import { SendHorizontal } from "lucide-react";
import { useState } from "react";

function ChatInput() {
  const [message, setMessage] = useState("");

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 flex items-center gap-4">
      <input
        type="text"
        placeholder="Ask anything about your goal..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="flex-1 outline-none bg-transparent text-slate-700"
      />

      <button className="bg-blue-600 text-white rounded-2xl p-3 hover:bg-blue-700 transition">
        <SendHorizontal size={20} />
      </button>
    </div>
  );
}

export default ChatInput;