import { useEffect, useState } from "react";
import API from "../../services/api";

import AIHeader from "./ai/AIHeader";
import EmptyChat from "./ai/EmptyChat";
import ChatInput from "./ai/ChatInput";
import ChatWindow from "./ai/ChatWindow";

function AIMentorTab({ goal }) {
  const [conversations, setConversations] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const goalId = goal?._id;

  // Load chat history on mount or goalId change
  useEffect(() => {
    if (!goalId) {
      setInitialLoading(false);
      return;
    }

    const fetchHistory = async () => {
      try {
        setInitialLoading(true);
        setError("");
        const res = await API.get(`/mentor/history/${goalId}`);
        setConversations(res.data.conversations || []);
      } catch (err) {
        console.error("Failed to fetch mentor history:", err);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchHistory();
  }, [goalId]);

  // Send message
  const handleSendMessage = async (text) => {
    if (!goalId || !text || !text.trim() || loading) return;

    const queryText = text.trim();
    setError("");

    // Optimistically show user question in chat window
    const tempId = `temp-${Date.now()}`;
    const tempItem = {
      tempId,
      question: queryText,
      response: null,
      createdAt: new Date().toISOString(),
    };

    setConversations((prev) => [...prev, tempItem]);
    setLoading(true);

    try {
      const res = await API.post("/mentor/chat", {
        goalId,
        question: queryText,
      });

      const savedConv = res.data.conversation;

      // Update conversations with full saved item
      setConversations((prev) =>
        prev.map((item) => (item.tempId === tempId ? savedConv : item))
      );
    } catch (err) {
      console.error("Failed to communicate with AI Mentor:", err);

      // Remove temp item on error and set friendly error message
      setConversations((prev) => prev.filter((item) => item.tempId !== tempId));

      const errMsg =
        err.response?.data?.message ||
        "Unable to reach the AI Mentor. Please try again.";

      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat history
  const handleClearHistory = async () => {
    if (!goalId || conversations.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your conversation history for this goal?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/mentor/history/${goalId}`);
      setConversations([]);
      setError("");
    } catch (err) {
      console.error("Failed to clear mentor history:", err);
      alert("Failed to clear chat history. Please try again.");
    }
  };

  if (initialLoading) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-12 text-center">
        <p className="text-slate-500">Loading AI Mentor conversation...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <AIHeader
        onClearHistory={handleClearHistory}
        hasHistory={conversations.length > 0}
      />

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-center text-sm font-medium text-red-600">
          ⚠️ {error}
        </div>
      )}

      {conversations.length === 0 ? (
        <EmptyChat onSelectPrompt={handleSendMessage} />
      ) : (
        <ChatWindow conversations={conversations} loading={loading} />
      )}

      <ChatInput onSendMessage={handleSendMessage} disabled={loading} />
    </div>
  );
}

export default AIMentorTab;