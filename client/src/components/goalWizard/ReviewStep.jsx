function ReviewStep() {
  return (
    <div className="border rounded-2xl overflow-hidden">

      <div className="bg-slate-50 p-6 border-b">

        <p className="text-xs uppercase text-gray-500">
          Your Goal
        </p>

        <h2 className="text-3xl font-bold mt-2">
          Master DSA
        </h2>

      </div>

      <div className="grid grid-cols-2">

        <Info title="Goal Type" value="Academic" />
        <Info title="Current Level" value="Beginner" />
        <Info title="Target Date" value="Sep 29, 2026" />
        <Info title="Daily Study" value="2 hours" />
        <Info title="Learning Style" value="Mixed" />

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

      <h3 className="font-semibold mt-2">
        {value}
      </h3>

    </div>
  );
}

export default ReviewStep;