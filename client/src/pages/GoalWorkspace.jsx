import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

import WorkspaceLayout from "../components/workspace/WorkspaceLayout";

function GoalWorkspace() {
  const { id } = useParams();

  const [goal, setGoal] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchGoal = async () => {
      try {
        const res = await API.get(`/goals/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setGoal(res.data.goal);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGoal();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FB]">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h2 className="mt-6 text-2xl font-bold">
            Loading Workspace...
          </h2>

          <p className="text-slate-500 mt-2">
            Preparing your learning environment.
          </p>
        </div>
      </div>
    );
  }

  if (!goal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FB]">
        <div className="text-center">
          <h2 className="text-3xl font-bold">
            Goal Not Found
          </h2>

          <p className="text-slate-500 mt-2">
            This goal doesn't exist or was deleted.
          </p>
        </div>
      </div>
    );
  }

  return <WorkspaceLayout goal={goal} />;
}

export default GoalWorkspace;