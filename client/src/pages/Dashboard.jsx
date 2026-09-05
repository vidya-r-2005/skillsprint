import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/dashboard/Navbar";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import StatsCards from "../components/dashboard/StatsCards";
import GoalGrid from "../components/dashboard/GoalGrid";
import ActivityChart from "../components/dashboard/ActivityChart";
import AICoach from "../components/dashboard/AICoach";

function Dashboard() {
  const [goals, setGoals] = useState([]);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const res = await API.get("/goals");

        setGoals(res.data.goals);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, []);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/dashboard");

        setDashboardData(res.data);

        console.log("Dashboard Data:", res.data);
      } catch (err) {
        console.log("Dashboard API Error:", err);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <main className="min-h-screen bg-[#F5F7FB] px-4 py-5">
      <div className="mx-auto max-w-[1440px]">
        <Navbar />

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
          <section className="space-y-6">
            <WelcomeSection />

            <StatsCards
          goals={goals}
          dashboardData={dashboardData}
        />

            <GoalGrid
              goals={goals}
              loading={loading}
            />

            <ActivityChart />
          </section>

          <AICoach />
        </div>
      </div>
    </main>
  );
}

export default Dashboard;