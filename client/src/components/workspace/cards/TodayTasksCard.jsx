import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Plus,
} from "lucide-react";

function TodayTasksCard() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Solve 3 LeetCode Problems",
      tag: "DSA",
      duration: "90 mins",
      completed: false,
    },
    {
      id: 2,
      title: "Watch Binary Search Video",
      tag: "Learning",
      duration: "40 mins",
      completed: true,
    },
    {
      id: 3,
      title: "Revise Yesterday's Notes",
      tag: "Revision",
      duration: "30 mins",
      completed: false,
    },
    {
      id: 4,
      title: "Complete One Mock Test",
      tag: "Practice",
      duration: "60 mins",
      completed: false,
    },
  ]);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  const completed = tasks.filter((t) => t.completed).length;

  const progress = Math.round(
    (completed / tasks.length) * 100
  );

  return (
    <section className="rounded-3xl bg-white border border-slate-200 shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between p-7 border-b">

        <div>

          <h2 className="text-2xl font-bold">
            Today's Tasks
          </h2>

          <p className="mt-1 text-slate-500">

            {completed} of {tasks.length} completed

          </p>

        </div>

        <div className="flex items-center gap-5">

          <div className="w-40">

            <div className="h-2 rounded-full bg-slate-200">

              <div
                className="h-2 rounded-full bg-green-500 transition-all"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>

          <button className="h-11 w-11 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700">

            <Plus size={20} />

          </button>

        </div>

      </div>

      {/* Tasks */}

      <div className="divide-y">

        {tasks.map((task) => (

          <div
            key={task.id}
            className="flex items-center justify-between px-7 py-5 hover:bg-slate-50 transition"
          >

            <div
              className="flex items-center gap-4 cursor-pointer"
              onClick={() => toggleTask(task.id)}
            >

              {task.completed ? (

                <CheckCircle2
                  size={22}
                  className="text-green-500"
                />

              ) : (

                <Circle
                  size={22}
                  className="text-slate-400"
                />

              )}

              <div>

                <h3
                  className={`font-semibold ${
                    task.completed
                      ? "line-through text-slate-400"
                      : ""
                  }`}
                >
                  {task.title}
                </h3>

                <div className="flex gap-3 mt-2">

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">

                    {task.tag}

                  </span>

                  <span className="text-sm text-slate-500">

                    {task.duration}

                  </span>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TodayTasksCard;