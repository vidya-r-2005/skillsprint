import TodayTasksCard from "./cards/TodayTasksCard";
import WeeklyProgressCard from "./cards/WeeklyProgressCard";
import NextMilestoneCard from "./cards/NextMilestoneCard";
import RecentActivityCard from "./cards/RecentActivityCard";

function DashboardTab({ goal }) {
  return (
    <div className="space-y-6">

      <TodayTasksCard goal={goal} />

      <WeeklyProgressCard />

      <NextMilestoneCard />

      <RecentActivityCard />

    </div>
  );
}

export default DashboardTab;