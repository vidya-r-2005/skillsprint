function TimelineStep({ goalData, setGoalData }) {
  const selectDurationPreset = (days) => {
    const target = new Date();
    target.setDate(target.getDate() + days);
    const formatted = target.toISOString().split("T")[0];
    setGoalData({
      ...goalData,
      targetDate: formatted,
    });
  };

  const getCalculatedDays = () => {
    if (!goalData.targetDate) return null;
    const target = new Date(goalData.targetDate);
    const now = new Date();
    const diffTime = target.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : null;
  };

  const calculatedDays = getCalculatedDays();

  return (
    <div className="space-y-8">
      <div>
        <label className="block font-semibold mb-3 text-slate-800">
          Target Duration
        </label>
        
        <p className="text-sm text-slate-500 mb-4">
          Choose a timeframe or select a target completion date.
        </p>

        {/* Quick Presets */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          {[30, 60, 90, 180].map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => selectDurationPreset(days)}
              className={`py-3 px-4 rounded-xl border text-sm font-semibold transition ${
                calculatedDays === days
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50"
              }`}
            >
              {days} Days
            </button>
          ))}
        </div>

        {/* Custom Target Date Picker */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
            Target Completion Date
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
            className="w-full border border-slate-300 rounded-xl p-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {calculatedDays && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-xl text-sm font-medium text-blue-700 flex items-center gap-2">
            <span>⏱️</span> Target period: <strong>{calculatedDays} days</strong>
          </div>
        )}
      </div>

      <div className="border-t border-slate-100 pt-6">
        <label className="block font-semibold mb-3 text-slate-800">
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
          className="w-full accent-blue-600"
        />

        <p className="mt-3 text-lg font-bold text-slate-800">
          {goalData.dailyStudyHours} {goalData.dailyStudyHours === 1 ? "hour" : "hours"} / day
        </p>
      </div>
    </div>
  );
}

export default TimelineStep;