import {
  ArrowRight,
  BookOpen,
  Clock3,
  Star,
  Target,
} from "lucide-react";

function NextMilestoneCard() {
  const milestone = {
    title: "Master Binary Search",
    difficulty: "Intermediate",
    duration: "2 Hours",
    completion: 45,
    topics: [
      "Binary Search Basics",
      "Lower Bound",
      "Upper Bound",
      "Search on Answer",
    ],
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-7 text-white">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm uppercase tracking-wider opacity-90">
              Next Milestone
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {milestone.title}
            </h2>

            <p className="mt-2 text-blue-100">
              Continue your learning journey.
            </p>

          </div>

          <div className="rounded-full bg-white/20 p-5">
            <Target size={34} />
          </div>

        </div>

      </div>

      {/* Body */}

      <div className="p-7">

        <div className="grid gap-5 md:grid-cols-3">

          <div className="rounded-2xl bg-slate-50 p-5">

            <BookOpen
              className="text-blue-600"
              size={22}
            />

            <p className="mt-3 text-sm text-slate-500">
              Difficulty
            </p>

            <h3 className="mt-1 font-bold text-lg">
              {milestone.difficulty}
            </h3>

          </div>

          <div className="rounded-2xl bg-slate-50 p-5">

            <Clock3
              className="text-green-600"
              size={22}
            />

            <p className="mt-3 text-sm text-slate-500">
              Estimated Time
            </p>

            <h3 className="mt-1 font-bold text-lg">
              {milestone.duration}
            </h3>

          </div>

          <div className="rounded-2xl bg-slate-50 p-5">

            <Star
              className="text-yellow-500"
              size={22}
            />

            <p className="mt-3 text-sm text-slate-500">
              Completion
            </p>

            <h3 className="mt-1 font-bold text-lg">
              {milestone.completion}%
            </h3>

          </div>

        </div>

        {/* Topics */}

        <div className="mt-8">

          <h3 className="text-lg font-bold">
            Topics Included
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            {milestone.topics.map((topic) => (

              <div
                key={topic}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:bg-slate-50 transition"
              >

                <div className="h-3 w-3 rounded-full bg-blue-600" />

                <span className="font-medium">
                  {topic}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* CTA */}

        <div className="mt-8 flex justify-end">

          <button className="flex items-center gap-3 rounded-2xl bg-blue-600 px-7 py-4 text-white font-semibold transition hover:bg-blue-700">

            Continue Learning

            <ArrowRight size={18} />

          </button>

        </div>

      </div>

    </section>
  );
}

export default NextMilestoneCard;