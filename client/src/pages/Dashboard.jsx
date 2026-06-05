import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await API.post(
        "/tasks",
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  // Complete Task
  const toggleTask = async (id) => {
    try {
      await API.put(
        `/tasks/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
  <div className="min-h-screen bg-slate-900 text-white p-6">

    {/* Header */}
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold">
          🚀 SkillSprint
        </h1>
        <p className="text-slate-400 mt-1">
          Build consistency every day
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
      >
        Logout
      </button>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

      <div className="bg-slate-800 p-5 rounded-xl">
        <h3 className="text-slate-400">Total Tasks</h3>
        <p className="text-3xl font-bold">
          {tasks.length}
        </p>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl">
        <h3 className="text-slate-400">Completed</h3>
        <p className="text-3xl font-bold text-green-400">
          {tasks.filter(task => task.completed).length}
        </p>
      </div>

      <div className="bg-slate-800 p-5 rounded-xl">
        <h3 className="text-slate-400">Pending</h3>
        <p className="text-3xl font-bold text-yellow-400">
          {tasks.filter(task => !task.completed).length}
        </p>
      </div>

    </div>

    {/* Add Task */}
    <form
      onSubmit={handleAddTask}
      className="flex gap-3 mb-8"
    >
      <input
        type="text"
        placeholder="Enter a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3"
      />

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg"
      >
        Add Task
      </button>
    </form>

    {/* Progress Bar */}
    <div className="mb-8">

      <div className="flex justify-between mb-2">
        <span>Progress</span>

        <span>
          {tasks.length === 0
            ? 0
            : Math.round(
                (tasks.filter(task => task.completed).length /
                  tasks.length) *
                  100
              )}
          %
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-3">
        <div
          className="bg-green-500 h-3 rounded-full"
          style={{
            width: `${
              tasks.length === 0
                ? 0
                : (
                    tasks.filter(task => task.completed).length /
                    tasks.length
                  ) * 100
            }%`,
          }}
        ></div>
      </div>

    </div>

    {/* Task List */}
    <div className="space-y-4">

      {tasks.length === 0 ? (

        <div className="text-center text-slate-400 py-10">
          No tasks yet. Add your first task 🚀
        </div>

      ) : (

        tasks.map((task) => (

          <div
            key={task._id}
            className="bg-slate-800 p-4 rounded-xl flex justify-between items-center"
          >
            <div>

              <p
                className={`text-lg ${
                  task.completed
                    ? "line-through text-slate-500"
                    : ""
                }`}
              >
                {task.title}
              </p>

            </div>

            <div className="flex gap-2">

              <button
                onClick={() => toggleTask(task._id)}
                className={`px-4 py-2 rounded-lg ${
                  task.completed
                    ? "bg-yellow-500 hover:bg-yellow-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {task.completed
                  ? "Undo"
                  : "Complete"}
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>

        ))

      )}

    </div>

  </div>
);
  
}

export default Dashboard;