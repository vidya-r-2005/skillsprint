import { MessageSquare } from "lucide-react";

function EmptyChat() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-12 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
        <MessageSquare className="text-blue-600" size={30} />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-800">
        Start a Conversation
      </h2>

      <p className="mt-3 text-slate-500 max-w-lg">
        Ask your AI Mentor anything about your learning goal. Generate study
        plans, clarify concepts, create quizzes, or receive personalized study
        guidance.
      </p>
    </div>
  );
}

export default EmptyChat;