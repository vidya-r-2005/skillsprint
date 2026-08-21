import {
  Brain,
  CheckCircle2,
  Trophy,
  Clock3,
} from "lucide-react";

function AICoach() {
  return (
    <section className="sticky top-5 space-y-6">

      <div className="rounded-[28px] border border-white bg-white p-6 shadow-sm">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">

            <Brain size={28} />

          </div>

          <div>

            <p className="text-sm font-semibold text-blue-600">
              AI Coach
            </p>

            <h2 className="text-2xl font-bold">
              Today's Advice
            </h2>

          </div>

        </div>

        <div className="mt-6 rounded-2xl bg-blue-50 p-5">

          <p className="font-semibold text-blue-700">
            🎯 You're making great progress!
          </p>

          <p className="mt-3 leading-7 text-slate-600">
            Complete your study session today to
            maintain your learning streak.
          </p>

        </div>

      </div>

      {/* Today's Tasks */}

      <div className="rounded-[28px] border border-white bg-white p-6 shadow-sm">

        <h3 className="text-xl font-bold">
          Today's Focus
        </h3>

        <div className="mt-6 space-y-5">

          <div className="flex gap-4">

            <CheckCircle2
              className="text-green-500"
            />

            <div>

              <h4 className="font-semibold">
                Complete 2 DSA Problems
              </h4>

              <p className="text-sm text-slate-500">
                Arrays & Sliding Window
              </p>

            </div>

          </div>

          <div className="flex gap-4">

            <Clock3
              className="text-blue-600"
            />

            <div>

              <h4 className="font-semibold">
                Study Session
              </h4>

              <p className="text-sm text-slate-500">
                2 Hours Today
              </p>

            </div>

          </div>

          <div className="flex gap-4">

            <Trophy
              className="text-orange-500"
            />

            <div>

              <h4 className="font-semibold">
                Next Milestone
              </h4>

              <p className="text-sm text-slate-500">
                Reach 25% Progress
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Motivation */}

      <div className="rounded-[28px] bg-blue-600 p-6 text-white shadow-lg">

        <p className="text-sm opacity-80">
          Daily Motivation
        </p>

        <h3 className="mt-4 text-2xl font-bold leading-9">
          Small lessons,
          practiced consistently,
          become extraordinary skills.
        </h3>

      </div>

    </section>
  );
}

export default AICoach;