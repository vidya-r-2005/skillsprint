function GoalInputStep({ goalData, setGoalData }) {
  return (
    <div className="max-w-3xl">

      <div className="mt-8">

        <label className="block text-sm font-semibold uppercase tracking-wider text-slate-700 mb-3">
          Your Goal
        </label>

        <input
          type="text"
          placeholder="Become a Full Stack Developer"
          value={goalData.title}
          onChange={(e) =>
            setGoalData({
              ...goalData,
              title: e.target.value,
            })
          }
          className="w-full rounded-2xl border border-slate-300 px-6 py-5 text-lg outline-none focus:border-[#243B6B] focus:ring-2 focus:ring-blue-100"
        />

      </div>

      <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">

        <p className="text-sm font-semibold text-blue-700">
          💡 Tip
        </p>

        <p className="mt-2 text-sm text-slate-600 leading-6">
          Be specific. Instead of
          <strong> "Learn Programming"</strong>,
          write
          <strong> "Become a Backend Developer"</strong>.
        </p>

      </div>

    </div>
  );
}

export default GoalInputStep;