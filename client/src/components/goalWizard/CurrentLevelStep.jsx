const levels = [
  {
    title: "Beginner",
    description: "I'm new to this topic",
  },
  {
    title: "Intermediate",
    description: "I know the basics and want to go deeper",
  },
  {
    title: "Advanced",
    description: "I'm experienced and chasing mastery",
  },
];

function CurrentLevelStep({ goalData, setGoalData }) {
  return (
    <div className="space-y-5">
      {levels.map((level) => {
        const selected =
          goalData.currentLevel === level.title;

        return (
          <button
            key={level.title}
            onClick={() =>
              setGoalData({
                ...goalData,
                currentLevel: level.title,
              })
            }
            className={`w-full rounded-2xl border-2 p-6 text-left transition
            ${
              selected
                ? "border-[#243B6B] bg-blue-50"
                : "border-gray-200 hover:border-[#243B6B]"
            }`}
          >
            <h2 className="text-xl font-semibold">
              {level.title}
            </h2>

            <p className="mt-2 text-gray-500">
              {level.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}

export default CurrentLevelStep;