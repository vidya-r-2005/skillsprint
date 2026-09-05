import { useEffect, useState } from "react";
import API from "../../services/api";

import TasksHeader from "./tasks/TasksHeader";
import TaskFilters from "./tasks/TaskFilters";
import TaskList from "./tasks/TaskList";

function TasksTab({ goalId }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const fetchTasks = async () => {
    if (!goalId) {
      setError("Goal ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      console.log("Fetching tasks for goal:", goalId);

      const res = await API.get(`/tasks/goal/${goalId}`);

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

  const handleAddTask = async (taskData) => {
    if (!goalId) {
      alert("Goal ID is missing.");
      return false;
    }

    try {
      await API.post("/tasks", {
        ...taskData,
        goalId,
      });

      await fetchTasks();

      return true;
    } catch (error) {
      console.error("Failed to create task:", error);

      alert(
        error.response?.data?.message ||
        "Failed to create task."
      );

      return false;
    }
  };

  // ==============================
  // Search + Filter
  // ==============================

  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      (task.description || "").toLowerCase().includes(searchText);

    if (!matchesSearch) {
      return false;
    }

    if (activeFilter === "All") {
      return true;
    }

    if (activeFilter === "Completed") {
      return task.completed;
    }

    if (!task.dueDate) {
      return false;
    }

    const today = new Date();
    const dueDate = new Date(task.dueDate);

    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    if (activeFilter === "Today") {
      return dueDate.getTime() === today.getTime();
    }

    if (activeFilter === "Upcoming") {
      return dueDate.getTime() > today.getTime();
    }

    return true;
  });

  return (
    <div className="space-y-6">

      <TasksHeader onAddTask={handleAddTask} />

      <TaskFilters
        search={search}
        setSearch={setSearch}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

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
            type="button"
            onClick={fetchTasks}
            className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-white"
          >
            Try Again
          </button>

        </div>
      )}

      {!loading && !error && (
        <TaskList
          tasks={filteredTasks}
          onRefresh={fetchTasks}
        />
      )}

    </div>
  );
}

export default TasksTab;