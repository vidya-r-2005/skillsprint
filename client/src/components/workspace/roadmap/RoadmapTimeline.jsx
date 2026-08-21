import MilestoneCard from "./MilestoneCard";

function RoadmapTimeline() {
  const milestones = [
    {
      id: 1,
      title: "Arrays",
      description: "Learn array traversal, prefix sums and basic problems.",
      duration: "4 Days",
      progress: 100,
      status: "completed",
      topics: [
        "Traversal",
        "Prefix Sum",
        "Two Sum",
        "Kadane's Algorithm",
      ],
    },
    {
      id: 2,
      title: "Strings",
      description: "Master string manipulation techniques.",
      duration: "3 Days",
      progress: 100,
      status: "completed",
      topics: [
        "Palindrome",
        "Anagrams",
        "Frequency Count",
        "Hashing",
      ],
    },
    {
      id: 3,
      title: "Binary Search",
      description: "Current learning milestone.",
      duration: "5 Days",
      progress: 60,
      status: "current",
      topics: [
        "Binary Search",
        "Lower Bound",
        "Upper Bound",
        "Search Space",
      ],
    },
    {
      id: 4,
      title: "Sliding Window",
      description: "Coming Next",
      duration: "4 Days",
      progress: 0,
      status: "locked",
      topics: [
        "Fixed Window",
        "Variable Window",
      ],
    },
    {
      id: 5,
      title: "Trees",
      description: "Binary Trees and BST",
      duration: "6 Days",
      progress: 0,
      status: "locked",
      topics: [
        "Traversal",
        "BST",
        "DFS",
        "BFS",
      ],
    },
    {
      id: 6,
      title: "Graphs",
      description: "Final milestone",
      duration: "8 Days",
      progress: 0,
      status: "locked",
      topics: [
        "DFS",
        "BFS",
        "Topological Sort",
      ],
    },
  ];

  return (
    <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8">

      <div className="mb-8">

        <h2 className="text-2xl font-bold">
          Learning Journey
        </h2>

        <p className="mt-2 text-slate-500">
          Complete each milestone to unlock the next stage.
        </p>

      </div>

      <div className="relative">

        {milestones.map((milestone, index) => (

          <div
            key={milestone.id}
            className="relative flex gap-8"
          >

            {/* Timeline */}

            <div className="flex flex-col items-center">

              <div
                className={`h-5 w-5 rounded-full border-4 ${
                  milestone.status === "completed"
                    ? "bg-green-500 border-green-500"
                    : milestone.status === "current"
                    ? "bg-blue-600 border-blue-600"
                    : "bg-slate-300 border-slate-300"
                }`}
              />

              {index !== milestones.length - 1 && (

                <div
                  className={`w-1 flex-1 min-h-[140px] ${
                    milestone.status === "completed"
                      ? "bg-green-400"
                      : "bg-slate-200"
                  }`}
                />

              )}

            </div>

            {/* Card */}

            <div className="flex-1 pb-10">

              <MilestoneCard milestone={milestone} />

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default RoadmapTimeline;