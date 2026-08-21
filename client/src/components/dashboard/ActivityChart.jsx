import { CalendarDays } from "lucide-react";

const activity = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 70 },
  { day: "Sat", value: 45 },
  { day: "Sun", value: 80 },
];

function ActivityChart() {
  return (
    <section className="rounded-[28px] border border-white bg-white p-6 shadow-sm">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold text-blue-600">
            Weekly Summary
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Learning Activity
          </h2>

        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2">

          <CalendarDays size={18} />

          <span className="font-medium">
            This Week
          </span>

        </div>

      </div>

      <div className="flex h-64 items-end gap-4">

        {activity.map((item) => (

          <div
            key={item.day}
            className="flex flex-1 flex-col items-center"
          >

            <div className="flex h-full w-full items-end">

              <div
                className="w-full rounded-full bg-blue-600 transition-all duration-500"
                style={{
                  height: `${item.value}%`,
                }}
              />

            </div>

            <span className="mt-3 text-sm font-medium text-slate-500">
              {item.day}
            </span>

          </div>

        ))}

      </div>

    </section>
  );
}

export default ActivityChart;