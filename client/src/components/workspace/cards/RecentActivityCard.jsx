import { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock3,
  Sparkles,
  FileText,
} from "lucide-react";
import API from "../../../services/api";

function RecentActivityCard({ goal }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatTimeAgo = (dateStr) => {
    if (!dateStr) return "Recently";
    const d = new Date(dateStr);
    const now = new Date();
    const isToday =
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear();

    const timeStr = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (isToday) return `Today • ${timeStr}`;

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday =
      d.getDate() === yesterday.getDate() &&
      d.getMonth() === yesterday.getMonth() &&
      d.getFullYear() === yesterday.getFullYear();

    if (isYesterday) return `Yesterday • ${timeStr}`;

    return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} • ${timeStr}`;
  };

  useEffect(() => {
    if (!goal?._id) {
      setLoading(false);
      return;
    }

    const fetchRecentActivity = async () => {
      try {
        setLoading(true);
        const [tasksRes, notesRes] = await Promise.all([
          API.get(`/tasks/goal/${goal._id}`).catch(() => ({ data: { tasks: [] } })),
          API.get(`/notes/goal/${goal._id}`).catch(() => ({ data: { notes: [] } })),
        ]);

        const tasks = tasksRes.data.tasks || [];
        const notes = notesRes.data.notes || [];

        const activityList = [];

        // Completed tasks
        tasks
          .filter((t) => t.completed)
          .forEach((t) => {
            activityList.push({
              id: `task-${t._id}`,
              title: `Completed task: "${t.title}"`,
              date: new Date(t.updatedAt || t.createdAt),
              type: "completed",
            });
          });

        // Notes created or updated
        notes.forEach((n) => {
          activityList.push({
            id: `note-${n._id}`,
            title: `Updated note: "${n.title || "Untitled"}"`,
            date: new Date(n.updatedAt || n.createdAt),
            type: "note",
          });
        });

        // Goal creation event
        if (goal.createdAt) {
          activityList.push({
            id: `goal-${goal._id}`,
            title: `Goal initialized: "${goal.title}"`,
            date: new Date(goal.createdAt),
            type: "ai",
          });
        }

        // Sort by date descending
        activityList.sort((a, b) => b.date - a.date);

        setActivities(activityList.slice(0, 5));
      } catch (err) {
        console.error("Failed to fetch recent activity:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentActivity();
  }, [goal?._id]);

  const getIcon = (type) => {
    switch (type) {
      case "completed":
        return <CheckCircle2 size={22} className="text-green-600" />;
      case "ai":
        return <Sparkles size={22} className="text-blue-600" />;
      case "note":
        return <FileText size={22} className="text-purple-600" />;
      default:
        return <Activity size={22} className="text-indigo-600" />;
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-slate-100 p-7">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Recent Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest learning updates and milestones
            </p>
          </div>

          <Activity size={28} className="text-blue-600" />
        </div>
      </div>

      {/* Timeline */}
      <div className="p-7">
        {loading ? (
          <p className="text-center text-sm text-slate-400 py-4">Loading activity...</p>
        ) : activities.length === 0 ? (
          <p className="text-center text-sm text-slate-400 py-4">No recent activity logged yet.</p>
        ) : (
          <div className="space-y-6">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100">
                  {getIcon(activity.type)}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 text-sm md:text-base">
                    {activity.title}
                  </h3>

                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <Clock3 size={13} />
                    {formatTimeAgo(activity.date)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentActivityCard;