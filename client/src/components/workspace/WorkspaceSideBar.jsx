import {
  LayoutDashboard,
  Map,
  CheckSquare,
  BookOpen,
  NotebookPen,
  Brain,
  Settings,
  User,
  ChevronLeft,
  Zap,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function WorkspaceSidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const menu = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      title: "Dashboard",
    },
    {
      id: "roadmap",
      icon: Map,
      title: "Roadmap",
    },
    {
      id: "tasks",
      icon: CheckSquare,
      title: "Tasks",
    },
    {
      id: "resources",
      icon: BookOpen,
      title: "Resources",
    },
    {
      id: "notes",
      icon: NotebookPen,
      title: "Notes",
    },
    {
      id: "mentor",
      icon: Brain,
      title: "AI Mentor",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-200 px-6 py-8 flex flex-col">

      {/* Logo */}

      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-3 text-left"
      >
        <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md">
          <Zap size={22} />
        </div>

        <div>
          <h1 className="text-xl font-bold">
            SkillSprint
          </h1>

          <p className="text-sm text-slate-500">
            Goal Workspace
          </p>
        </div>
      </button>

      {/* Back Button */}

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-10 flex items-center gap-3 rounded-2xl bg-blue-50 text-blue-700 px-4 py-3 hover:bg-blue-100 transition-all duration-200"
      >
        <ChevronLeft size={18} />

        <span className="font-medium">
          Back to Dashboard
        </span>
      </button>

      {/* Navigation */}

      <div className="mt-10 flex flex-col gap-3">

        {menu.map((item) => {

          const Icon = item.icon;

          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 rounded-2xl px-4 py-4 transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg scale-[1.02]"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              <Icon size={21} />

              <span className="font-medium">
                {item.title}
              </span>
            </button>
          );

        })}

      </div>

      {/* Bottom Section */}

      <div className="mt-auto border-t border-slate-200 pt-5 space-y-2">

        <button
          onClick={() => navigate("/profile")}
          className="w-full flex items-center gap-4 rounded-2xl px-4 py-4 text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-all duration-200"
        >
          <User size={20} />

          <span className="font-medium">
            Profile
          </span>
        </button>

        <button
          onClick={() => navigate("/settings")}
          className="w-full flex items-center gap-4 rounded-2xl px-4 py-4 text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-all duration-200"
        >
          <Settings size={20} />

          <span className="font-medium">
            Settings
          </span>
        </button>

      </div>

    </aside>
  );
}

export default WorkspaceSidebar;