function TimelineStep() {
  return (
    <div>

      <div className="grid grid-cols-2 gap-6">

        <div>

          <label className="text-sm font-semibold uppercase tracking-wider">
            Target Date
          </label>

          <input
            type="date"
            className="mt-3 w-full border rounded-xl px-5 py-4"
          />

        </div>

        <div>

          <label className="text-sm font-semibold uppercase tracking-wider">
            Daily Commitment
          </label>

          <div className="mt-3 text-4xl font-bold">
            2 hours
          </div>

        </div>

      </div>

      <div className="mt-10">

        <input
          type="range"
          min="1"
          max="8"
          defaultValue="2"
          className="w-full"
        />

        <div className="flex justify-between mt-2 text-gray-500 text-sm">
          <span>1 hour</span>
          <span>8 hours</span>
        </div>

      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-5">

        <p className="text-xs uppercase text-gray-500">
          Estimated Completion
        </p>

        <h3 className="mt-2 font-semibold text-lg">
          A focused 12-week sprint
        </h3>

      </div>

    </div>
  );
}

export default TimelineStep;