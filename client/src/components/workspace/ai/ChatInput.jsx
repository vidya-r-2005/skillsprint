import { SendHorizontal } from "lucide-react";
import { useState } from "react";

function ChatInput({ onSendMessage, disabled }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim() || disabled) return;
    onSendMessage(message.trim());
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-slate-200 shadow-sm p-3 flex items-center gap-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition"
    >
      <input
        type="text"
        placeholder={disabled ? "AI Mentor is thinking..." : "Ask anything about your goal..."}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className="flex-1 outline-none bg-transparent px-3 text-slate-800 placeholder-slate-400 disabled:opacity-60"
      />

      <button
        type="submit"
        disabled={!message.trim() || disabled}
        className="bg-blue-600 text-white rounded-2xl p-3 hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 transition shadow-sm"
        title="Send message"
      >
        <SendHorizontal size={20} />
      </button>
    </form>
  );
}

export default ChatInput;