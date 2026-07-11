function ReviewStep({ goalData }) {
  return (
    <div className="rounded-2xl border overflow-hidden">

      <div className="p-6 bg-slate-50">

        <h2 className="text-3xl font-bold">
          {goalData.title || "No Goal"}
        </h2>

      </div>

      <div className="grid grid-cols-2">

        <Info
          title="Goal Type"
          value={goalData.goalType}
        />

        <Info
          title="Current Level"
          value={goalData.currentLevel}
        />

        <Info
          title="Target Date"
          value={goalData.targetDate}
        />

        <Info
          title="Study Hours"
          value={`${goalData.dailyStudyHours} hrs/day`}
        />

        <Info
          title="Learning Style"
          value={goalData.learningStyle}
        />

      </div>

    </div>
  );
}

function Info({ title, value }) {
  return (
    <div className="border p-5">

      <p className="text-xs uppercase text-gray-500">
        {title}
      </p>

      <h3 className="mt-2 font-semibold">
        {value || "-"}
      </h3>

    </div>
  );
}

export default ReviewStep;