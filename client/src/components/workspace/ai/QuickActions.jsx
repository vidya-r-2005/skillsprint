import {
  BookOpen,
  Map,
  ClipboardList,
  FileText,
  Brain,
  BarChart3,
} from "lucide-react";

import QuickActionCard from "./QuickActionCard";

function QuickActions() {
  const actions = [
    {
      title: "Explain Topic",
      description: "Understand difficult concepts in simple words.",
      icon: BookOpen,
    },
    {
      title: "Generate Roadmap",
      description: "Create a personalized learning roadmap.",
      icon: Map,
    },
    {
      title: "Today's Study Plan",
      description: "Plan today's study session based on your progress.",
      icon: ClipboardList,
    },
    {
      title: "Summarize Notes",
      description: "Turn lengthy notes into concise summaries.",
      icon: FileText,
    },
    {
      title: "Quiz Me",
      description: "Practice with AI-generated questions.",
      icon: Brain,
    },
    {
      title: "Analyze Progress",
      description: "Receive insights into your learning journey.",
      icon: BarChart3,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {actions.map((action) => (
        <QuickActionCard key={action.title} {...action} />
      ))}
    </div>
  );
}

export default QuickActions;