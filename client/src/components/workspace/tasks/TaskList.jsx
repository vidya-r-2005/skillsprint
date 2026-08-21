import TaskCard from "./TaskCard";

function TaskList({ tasks, onRefresh }) {

  if (tasks.length === 0) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">

        <h3 className="text-xl font-semibold text-slate-800">
          No tasks yet
        </h3>

        <p className="mt-2 text-slate-500">
          Add your first learning task to get started.
        </p>

      </section>
    );
  }

  return (
    <section className="space-y-5">

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onRefresh={onRefresh}
        />
      ))}

    </section>
  );
}

export default TaskList;