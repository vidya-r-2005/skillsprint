const styles = [
  "Videos",
  "Reading",
  "Projects",
  "Practice",
  "Mixed",
];

function LearningStyleStep({
  goalData,
  setGoalData,
}) {
  return (
    <div className="grid grid-cols-2 gap-5">

      {styles.map((style) => {

        const selected =
          goalData.learningStyle === style;

        return (
          <button
            key={style}
            onClick={() =>
              setGoalData({
                ...goalData,
                learningStyle: style,
              })
            }
            className={`rounded-2xl border-2 p-6 text-left transition
            ${
              selected
                ? "border-[#243B6B] bg-blue-50"
                : "border-gray-200 hover:border-[#243B6B]"
            }`}
          >
            <h3 className="text-xl font-semibold">
              {style}
            </h3>
          </button>
        );

      })}

    </div>
  );
}

export default LearningStyleStep;