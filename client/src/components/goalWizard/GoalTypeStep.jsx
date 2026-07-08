const goalTypes = [
  {
    title: "Academic",
    subtitle: "Courses & degrees",
    icon: "🎓",
  },
  {
    title: "Career",
    subtitle: "Grow professionally",
    icon: "📈",
  },
  {
    title: "Skill",
    subtitle: "Master a craft",
    icon: "✨",
  },
  {
    title: "Certification",
    subtitle: "Earn credentials",
    icon: "🏅",
  },
  {
    title: "Language",
    subtitle: "Connect globally",
    icon: "🌍",
  },
  {
    title: "Personal Development",
    subtitle: "Become your best",
    icon: "💪",
  },
];

function GoalTypeStep() {
  return (
    <div className="grid grid-cols-3 gap-5">

      {goalTypes.map((type) => (

        <button
          key={type.title}
          className="
          border
          border-gray-200
          rounded-2xl
          p-6
          text-left
          transition
          hover:border-[#243B6B]
          hover:shadow-lg
          hover:-translate-y-1
          "

        >

          <div className="text-2xl">
            {type.icon}
          </div>

          <h3 className="mt-8 text-xl font-semibold">

            {type.title}

          </h3>

          <p className="text-gray-500 mt-2">

            {type.subtitle}

          </p>

        </button>

      ))}

    </div>
  );
}

export default GoalTypeStep;