import AIHeader from "./ai/AIHeader";
import QuickActions from "./ai/QuickActions";
import EmptyChat from "./ai/EmptyChat";
import ChatInput from "./ai/ChatInput";

function AIMentorTab() {
  return (
    <div className="space-y-8">

      <AIHeader />

      <QuickActions />

      <EmptyChat />

      <ChatInput />

    </div>
  );
}

export default AIMentorTab;