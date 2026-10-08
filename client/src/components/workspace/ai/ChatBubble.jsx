import { Sparkles, User } from "lucide-react";

function ChatBubble({ sender, text, timestamp }) {
  const isUser = sender === "user";

  return (
    <div
      className={`flex gap-4 mb-6 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-gradient-to-tr from-indigo-600 to-blue-600 text-white"
        }`}
      >
        {isUser ? <User size={20} /> : <Sparkles size={20} />}
      </div>

      {/* Message Content */}
      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-5 shadow-sm leading-relaxed ${
          isUser
            ? "bg-blue-600 text-white rounded-tr-none"
            : "bg-white border border-slate-200 text-slate-800 rounded-tl-none"
        }`}
      >
        <div className="flex items-center justify-between gap-4 mb-2 pb-1 border-b border-white/10">
          <span className="text-xs font-semibold opacity-90">
            {isUser ? "You" : "AI Mentor"}
          </span>
          {timestamp && (
            <span className="text-[11px] opacity-75">
              {new Date(timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>

        {/* Text with basic line break formatting */}
        <div className="whitespace-pre-wrap text-sm md:text-base">
          {text}
        </div>
      </div>
    </div>
  );
}

export default ChatBubble;
