const styles = [
  ["Videos", "Watch & absorb", "▶️"],
  ["Reading", "Learn through text", "📄"],
  ["Projects", "Build real things", "🧩"],
  ["Practice", "Repeat & improve", "🏷️"],
  ["Mixed approach", "A balanced blend of everything", "⚙️"],
];

function LearningStyleStep() {
  return (
    <div className="grid grid-cols-2 gap-5">

      {styles.map(([title, subtitle, icon]) => (

        <button
          key={title}
          className="border rounded-2xl p-6 text-left hover:border-[#243B6B]"
        >

          <div className="text-2xl">
            {icon}
          </div>

          <h3 className="font-semibold mt-5">
            {title}
          </h3>

          <p className="text-gray-500 mt-2">
            {subtitle}
          </p>

        </button>

      ))}

    </div>
  );
}

export default LearningStyleStep;