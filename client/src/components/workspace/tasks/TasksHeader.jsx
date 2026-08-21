import { Plus, ClipboardCheck } from "lucide-react";

function TasksHeader() {
  return (
    <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-7">

      <div className="flex items-center justify-between">

        <div>

          <div className="flex items-center gap-2">

            <ClipboardCheck
              className="text-blue-600"
              size={22}
            />

            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Task Manager
            </span>

          </div>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Manage Your Learning Tasks
          </h1>

          <p className="mt-2 text-slate-500">
            Stay productive by organizing your daily learning tasks.
          </p>

        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-white font-semibold transition hover:bg-blue-700">

          <Plus size={20} />

          Add Task

        </button>

      </div>

    </section>
  );
}

export default TasksHeader;