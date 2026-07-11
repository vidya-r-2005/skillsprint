function TimelineStep({ goalData, setGoalData }) {
  return (
    <div>

      <label className="block font-semibold mb-3">
        Target Date
      </label>

      <input
        type="date"
        value={goalData.targetDate}
        onChange={(e) =>
          setGoalData({
            ...goalData,
            targetDate: e.target.value,
          })
        }
        className="w-full border rounded-xl p-4"
      />

      <div className="mt-10">

        <label className="block font-semibold mb-4">
          Daily Study Hours
        </label>

        <input
          type="range"
          min="1"
          max="8"
          value={goalData.dailyStudyHours}
          onChange={(e) =>
            setGoalData({
              ...goalData,
              dailyStudyHours: Number(e.target.value),
            })
          }
          className="w-full"
        />

        <p className="mt-3 text-lg font-semibold">
          {goalData.dailyStudyHours} hours/day
        </p>

      </div>

    </div>
  );
}

export default TimelineStep;