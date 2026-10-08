import { useEffect, useState } from "react";
import {
  TrendingUp,
  Clock3,
  CalendarDays,
} from "lucide-react";
import API from "../../../services/api";

function WeeklyProgressCard({ goal }) {
  const [weekData, setWeekData] = useState([
    { day: "Mon", count: 0, hours: 0 },
    { day: "Tue", count: 0, hours: 0 },
    { day: "Wed", count: 0, hours: 0 },
    { day: "Thu", count: 0, hours: 0 },
    { day: "Fri", count: 0, hours: 0 },
    { day: "Sat", count: 0, hours: 0 },
    { day: "Sun", count: 0, hours: 0 },
  ]);
  const [activeDaysCount, setActiveDaysCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const dailyTargetHours = Number(goal?.dailyStudyHours || 2);

  useEffect(() => {
    if (!goal?._id) {
      setLoading(false);
      return;
    }

    const fetchWeeklyProgress = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/tasks/goal/${goal._id}`);
        const tasks = res.data.tasks || [];

        // Get dates of current week (Monday to Sunday)
        const now = new Date();
        const currentDayOfWeek = now.getDay(); // 0 is Sunday
        const distanceToMon = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
        
        const monday = new Date(now);
        monday.setDate(now.getDate() + distanceToMon);
        monday.setHours(0, 0, 0, 0);

        const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        const counts = [0, 0, 0, 0, 0, 0, 0];

        tasks.forEach((t) => {
          if (t.completed && t.updatedAt) {
            const completedDate = new Date(t.updatedAt);
            if (completedDate >= monday) {
              let dayIdx = completedDate.getDay() - 1;
              if (dayIdx === -1) dayIdx = 6; // Sunday
              if (dayIdx >= 0 && dayIdx < 7) {
                counts[dayIdx] += 1;
              }
            }
          }
        });

        let activeCount = 0;
        const formatted = days.map((day, idx) => {
          const taskCount = counts[idx];
          if (taskCount > 0) activeCount++;
          // Estimate hours based on completed tasks
          const estHours = taskCount > 0 ? Math.min(6, taskCount * 1.5) : 0;
          return { day, count: taskCount, hours: estHours };
        });

        setWeekData(formatted);
        setActiveDaysCount(activeCount);
      } catch (err) {
        console.error("Failed to calculate weekly progress:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeeklyProgress();
  }, [goal?._id]);

  const totalHours = weekData.reduce((sum, d) => sum + d.hours, 0);
  const consistencyPct = Math.min(100, Math.round((activeDaysCount / 7) * 100));
  const avgHoursPerDay = activeDaysCount > 0 ? (totalHours / activeDaysCount).toFixed(1) : "0.0";

  const maxHours = Math.max(...weekData.map((d) => d.hours), 4);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Weekly Learning Activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Real task completion consistency for this week.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-50 px-5 py-3 text-right">
          <p className="text-xs font-semibold uppercase text-blue-500">
            Est. Hours
          </p>
          <h3 className="text-2xl font-bold text-blue-600">
            {totalHours.toFixed(1)} hrs
          </h3>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-10 flex items-end justify-between h-52 px-2">
        {weekData.map((item) => {
          const heightPct = maxHours > 0 ? (item.hours / maxHours) * 100 : 0;
          const barHeight = Math.max(12, Math.round(heightPct));

          return (
            <div key={item.day} className="flex flex-col items-center gap-3 w-12">
              <span className="text-xs font-semibold text-slate-400">
                {item.count > 0 ? `${item.hours}h` : ""}
              </span>
              <div
                className={`w-10 rounded-t-2xl transition-all duration-500 ${
                  item.count > 0 ? "bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20" : "bg-slate-100"
                }`}
                style={{
                  height: `${barHeight}%`,
                }}
              />
              <span className="text-xs font-bold text-slate-600">
                {item.day}
              </span>
            </div>
          );
        })}
      </div>

      {/* Metrics Row */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-5">
          <TrendingUp size={20} className="text-green-600" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Weekly Consistency
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">
            {loading ? "..." : `${consistencyPct}%`}
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-5">
          <Clock3 size={20} className="text-blue-600" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Avg / Active Day
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">
            {loading ? "..." : `${avgHoursPerDay} hrs`}
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-5">
          <CalendarDays size={20} className="text-purple-600" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Active Study Days
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900">
            {loading ? "..." : `${activeDaysCount} / 7`}
          </h3>
        </div>
      </div>
    </section>
  );
}

export default WeeklyProgressCard;