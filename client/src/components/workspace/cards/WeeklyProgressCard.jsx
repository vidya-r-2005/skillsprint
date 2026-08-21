import {
  TrendingUp,
  Clock3,
  CalendarDays,
} from "lucide-react";

function WeeklyProgressCard() {
  const weekData = [
    { day: "Mon", hours: 2 },
    { day: "Tue", hours: 3 },
    { day: "Wed", hours: 1 },
    { day: "Thu", hours: 4 },
    { day: "Fri", hours: 2 },
    { day: "Sat", hours: 5 },
    { day: "Sun", hours: 3 },
  ];

  const totalHours = weekData.reduce(
    (sum, day) => sum + day.hours,
    0
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            Weekly Progress
          </h2>

          <p className="mt-1 text-slate-500">
            Track your learning consistency.
          </p>

        </div>

        <div className="rounded-2xl bg-blue-50 px-5 py-3">

          <p className="text-xs uppercase text-blue-500">
            Total
          </p>

          <h3 className="text-2xl font-bold text-blue-600">
            {totalHours} hrs
          </h3>

        </div>

      </div>

      <div className="mt-10 flex items-end justify-between h-56">

        {weekData.map((item) => (

          <div
            key={item.day}
            className="flex flex-col items-center gap-3"
          >

            <div
              className="w-12 rounded-t-2xl bg-blue-600 transition-all hover:bg-blue-700"
              style={{
                height: `${item.hours * 32}px`,
              }}
            />

            <span className="text-sm font-medium text-slate-500">
              {item.day}
            </span>

          </div>

        ))}

      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <div className="rounded-2xl bg-slate-50 p-5">

          <TrendingUp
            size={20}
            className="text-green-600"
          />

          <p className="mt-3 text-sm text-slate-500">
            Consistency
          </p>

          <h3 className="text-xl font-bold">
            92%
          </h3>

        </div>

        <div className="rounded-2xl bg-slate-50 p-5">

          <Clock3
            size={20}
            className="text-blue-600"
          />

          <p className="mt-3 text-sm text-slate-500">
            Avg / Day
          </p>

          <h3 className="text-xl font-bold">
            2.8 hrs
          </h3>

        </div>

        <div className="rounded-2xl bg-slate-50 p-5">

          <CalendarDays
            size={20}
            className="text-purple-600"
          />

          <p className="mt-3 text-sm text-slate-500">
            Study Days
          </p>

          <h3 className="text-xl font-bold">
            7 / 7
          </h3>

        </div>

      </div>

    </section>
  );
}

export default WeeklyProgressCard;