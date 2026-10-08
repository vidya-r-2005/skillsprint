import { useEffect, useRef } from "react";
import ChatBubble from "./ChatBubble";
import { Sparkles } from "lucide-react";

function ChatWindow({ conversations, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, loading]);

  return (
    <div className="bg-slate-50/70 rounded-3xl border border-slate-200 p-6 max-h-[550px] min-h-[350px] overflow-y-auto shadow-inner">
      {conversations.map((item) => (
        <div key={item._id || item.tempId}>
          {/* User Question */}
          <ChatBubble
            sender="user"
            text={item.question}
            timestamp={item.createdAt}
          />

          {/* AI Response */}
          {item.response && (
            <ChatBubble
              sender="mentor"
              text={item.response}
              timestamp={item.createdAt}
            />
          )}
        </div>
      ))}

      {/* Thinking / Loading indicator */}
      {loading && (
        <div className="flex gap-4 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-sm">
            <Sparkles size={20} className="animate-spin" />
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl rounded-tl-none p-5 shadow-sm flex items-center gap-3 text-slate-600 text-sm">
            <span className="font-medium">AI Mentor is thinking</span>
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;
