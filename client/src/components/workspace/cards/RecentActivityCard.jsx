import {
  Activity,
  CheckCircle2,
  Clock3,
  Sparkles,
} from "lucide-react";

function RecentActivityCard() {
  const activities = [
    {
      id: 1,
      title: "Completed Binary Search Basics",
      time: "Today • 10:45 AM",
      type: "completed",
    },
    {
      id: 2,
      title: "AI generated today's study plan",
      time: "Today • 9:15 AM",
      type: "ai",
    },
    {
      id: 3,
      title: "Finished 3 LeetCode problems",
      time: "Yesterday • 8:20 PM",
      type: "completed",
    },
    {
      id: 4,
      title: "Created a new learning note",
      time: "Yesterday • 5:10 PM",
      type: "note",
    },
  ];

  const getIcon = (type) => {
    switch (type) {
      case "completed":
        return (
          <CheckCircle2
            size={22}
            className="text-green-600"
          />
        );

      case "ai":
        return (
          <Sparkles
            size={22}
            className="text-blue-600"
          />
        );

      default:
        return (
          <Activity
            size={22}
            className="text-purple-600"
          />
        );
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b p-7">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold">
              Recent Activity
            </h2>

            <p className="mt-1 text-slate-500">
              Your latest learning updates
            </p>

          </div>

          <Activity
            size={30}
            className="text-blue-600"
          />

        </div>

      </div>

      {/* Timeline */}

      <div className="p-7">

        <div className="space-y-6">

          {activities.map((activity) => (

            <div
              key={activity.id}
              className="flex items-start gap-5"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">

                {getIcon(activity.type)}

              </div>

              <div className="flex-1">

                <h3 className="font-semibold text-slate-800">
                  {activity.title}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

                  <Clock3 size={14} />

                  {activity.time}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default RecentActivityCard;