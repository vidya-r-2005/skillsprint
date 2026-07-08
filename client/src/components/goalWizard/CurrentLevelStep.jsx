const levels = [
  {
    id: "Beginner",
    title: "Beginner",
    description: "I'm new to this topic",
  },
  {
    id: "Intermediate",
    title: "Intermediate",
    description: "I know the basics and want to go deeper",
  },
  {
    id: "Advanced",
    title: "Advanced",
    description: "I'm experienced and chasing mastery",
  },
];

function CurrentLevelStep() {
  return (
    <div className="space-y-5">

      {levels.map((level, index) => (

        <button
          key={level.id}
          className="
            w-full
            border
            border-gray-200
            rounded-2xl
            px-7
            py-6
            flex
            items-center
            justify-between
            transition
            hover:border-[#243B6B]
            hover:shadow-md
          "
        >

          <div className="flex items-center gap-6">

            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
              {String(index + 1).padStart(2, "0")}
            </div>

            <div className="text-left">

              <h3 className="font-semibold text-xl">
                {level.title}
              </h3>

              <p className="text-gray-500 mt-1">
                {level.description}
              </p>

            </div>

          </div>

          <div className="text-2xl">
            →
          </div>

        </button>

      ))}

    </div>
  );
}

export default CurrentLevelStep;