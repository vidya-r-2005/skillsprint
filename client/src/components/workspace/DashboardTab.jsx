import TodayTasksCard from "./cards/TodayTasksCard";
import WeeklyProgressCard from "./cards/WeeklyProgressCard";
import NextMilestoneCard from "./cards/NextMilestoneCard";
import RecentActivityCard from "./cards/RecentActivityCard";

function DashboardTab({ goal, setActiveTab }) {
  return (
    <div className="space-y-6">

      <TodayTasksCard goal={goal} setActiveTab={setActiveTab} />

      <WeeklyProgressCard goal={goal} />

      <NextMilestoneCard goal={goal} setActiveTab={setActiveTab} />

      <RecentActivityCard goal={goal} setActiveTab={setActiveTab} />

    </div>
  );
}

export default DashboardTab;