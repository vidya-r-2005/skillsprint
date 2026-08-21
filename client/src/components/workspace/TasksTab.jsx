import { useEffect, useState } from "react";
import axios from "axios";

import TasksHeader from "./tasks/TasksHeader";
import TaskFilters from "./tasks/TaskFilters";
import TaskList from "./tasks/TaskList";

function TasksTab({ goalId }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    if (!goalId) {
      setError("Goal ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      console.log("Fetching tasks for goal:", goalId);

      const res = await axios.get(
        `http://localhost:5000/api/tasks/goal/${goalId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Tasks response:", res.data);

      setTasks(res.data.tasks || []);

    } catch (err) {
      console.error("Failed to fetch tasks:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load tasks"
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [goalId]);

  return (
    <div className="space-y-6">

      <TasksHeader />

      <TaskFilters />

      {loading && (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-slate-500">
            Loading tasks...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-10 text-center">
          <h3 className="text-lg font-semibold text-red-700">
            Failed to load tasks
          </h3>

          <p className="mt-2 text-red-600">
            {error}
          </p>

          <button
            onClick={fetchTasks}
            className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-white"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <TaskList
          tasks={tasks}
          onRefresh={fetchTasks}
        />
      )}

    </div>
  );
}

export default TasksTab;