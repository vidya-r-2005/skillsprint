function GoalInputStep() {
  return (
    <div className="max-w-2xl">

      <h1 className="text-5xl font-bold text-slate-900 leading-tight">

        What do you want
        <br />
        to achieve?

      </h1>

      <p className="text-slate-500 mt-5 text-lg leading-8">

        Tell SkillSprint about your learning goal.
        We'll create a roadmap personalized for you.

      </p>

      <div className="mt-12">

        <label className="font-semibold text-slate-700">
          Goal Title
        </label>

        <input
          type="text"
          placeholder="Become a Full Stack Developer"
          className="mt-4 w-full border-2 border-slate-200 rounded-2xl px-6 py-5 text-lg outline-none focus:border-blue-500"
        />

      </div>

      <div className="bg-blue-50 rounded-2xl p-6 mt-10 border border-blue-100">

        <p className="font-semibold text-blue-700">
          💡 Tip
        </p>

        <p className="mt-3 text-slate-600 leading-7">

          Be specific.

          Instead of "Learn Programming"

          write

          "Become a Backend Developer"

        </p>

      </div>

    </div>
  );
}

export default GoalInputStep;