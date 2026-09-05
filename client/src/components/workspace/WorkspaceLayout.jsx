import { useState } from "react";

import WorkspaceSidebar from "./WorkspaceSidebar";
import WorkspaceHeader from "./WorkspaceHeader";
import DashboardTab from "./DashboardTab";
import RoadmapTab from "./RoadmapTab";
import TasksTab from "./TasksTab";
import ResourcesTab from "./ResourcesTab";
import NotesTab from "./NotesTab";
import AIMentorTab from "./AIMentorTab";

function WorkspaceLayout({ goal }) {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardTab
            goal={goal}
            setActiveTab={setActiveTab}
          />
        );

      case "roadmap":
        return <RoadmapTab goal={goal} />;

      case "tasks":
        return <TasksTab goalId={goal._id} />;

      case "resources":
        return <ResourcesTab goal={goal} />;

      case "notes":
        return <NotesTab goal={goal} />;

      case "mentor":
        return <AIMentorTab goal={goal} />;

      default:
        return <DashboardTab goal={goal} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex">

      <WorkspaceSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 p-8">

        <WorkspaceHeader goal={goal} />

        

        <div className="mt-10">
          {renderContent()}
        </div>

      </main>

    </div>
  );
}

export default WorkspaceLayout;