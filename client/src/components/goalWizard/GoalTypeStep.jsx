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

function GoalTypeStep({ goalData, setGoalData }) {
  return (
    <div className="grid grid-cols-3 gap-5">
      {goalTypes.map((type) => {
        const selected = goalData.goalType === type.title;

        return (
          <button
            key={type.title}
            onClick={() =>
              setGoalData({
                ...goalData,
                goalType: type.title,
              })
            }
            className={`rounded-2xl p-6 text-left transition border-2
            ${
              selected
                ? "border-[#243B6B] bg-blue-50"
                : "border-gray-200 hover:border-[#243B6B]"
            }`}
          >
            <div className="text-3xl">{type.icon}</div>

            <h3 className="mt-6 text-lg font-semibold">
              {type.title}
            </h3>

            <p className="mt-2 text-gray-500">
              {type.subtitle}
            </p>
          </button>
        );
      })}
    </div>
  );
}

export default GoalTypeStep;