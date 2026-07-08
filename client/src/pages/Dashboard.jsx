import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import GoalCard from "../components/GoalCard";

function Dashboard() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchGoals = async () => {
    try {
      const res = await API.get("/goals", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setGoals(res.data.goals);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const activeGoals = goals.filter(
    (goal) => goal.status === "Active"
  ).length;

  const completedGoals = goals.filter(
    (goal) => goal.status === "Completed"
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">

      {/* Header */}

      <div className="flex justify-between items-center px-10 py-8 border-b border-slate-800">

        <div>
          <h1 className="text-4xl font-bold">
            🚀 SkillSprint
          </h1>

          <p className="text-slate-400 mt-2">
            Welcome back! Continue your learning journey.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="max-w-7xl mx-auto px-8 py-10">

        {/* Dashboard Heading */}

        <div className="flex justify-between items-center mb-8">

          <div>
            <h2 className="text-3xl font-bold">
              My Goals
            </h2>

            <p className="text-slate-400">
              Manage all your learning goals from one place.
            </p>
          </div>

          <button
            onClick={() => navigate("/goal-wizard")}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
          >
            + Create Goal
          </button>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-slate-800 rounded-2xl p-6">

            <h3 className="text-slate-400">
              Total Goals
            </h3>

            <p className="text-4xl font-bold mt-2">
              {goals.length}
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-6">

            <h3 className="text-slate-400">
              Active Goals
            </h3>

            <p className="text-4xl font-bold text-green-400 mt-2">
              {activeGoals}
            </p>

          </div>

          <div className="bg-slate-800 rounded-2xl p-6">

            <h3 className="text-slate-400">
              Completed Goals
            </h3>

            <p className="text-4xl font-bold text-blue-400 mt-2">
              {completedGoals}
            </p>

          </div>

        </div>

        {/* Goal Cards */}

        {loading ? (

          <div className="text-center text-slate-400 py-16">
            Loading goals...
          </div>

        ) : goals.length === 0 ? (

          <div className="bg-slate-800 rounded-2xl p-12 text-center">

            <h2 className="text-2xl font-bold mb-3">
              🎯 No Goals Yet
            </h2>

            <p className="text-slate-400 mb-6">
              Create your first learning goal and start your journey.
            </p>

            <button
              onClick={() => navigate("/goal-wizard")}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"
            >
              Create Your First Goal
            </button>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {goals.map((goal) => (
              <GoalCard
                key={goal._id}
                goal={goal}
              />
            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;