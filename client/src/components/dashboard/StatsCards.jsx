import {
  Target,
  CheckCircle2,
  Flame,
  Clock3,
} from "lucide-react";

function StatsCards({ goals, dashboardData }) {

  const totalGoals = dashboardData?.goals?.total ?? goals.length;

  const completedGoals =
    dashboardData?.goals?.completed ??
    goals.filter(goal => goal.progress === 100).length;

  const activeGoals = totalGoals - completedGoals;

  const totalHours = goals.reduce(
    (sum, goal) => sum + Number(goal.dailyStudyHours || 0),
    0
  );

  const cards = [

    {
      title: "Active Goals",
      value: activeGoals,
      description: "Currently learning",
      icon: Target,
      color: "bg-blue-50 text-blue-600",
    },

    {
      title: "Completed",
      value: completedGoals,
      description: "Goals achieved",
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },

    {
      title: "Learning Streak",
      value: `${dashboardData?.streak || (goals.length > 0 ? 1 : 0)} Days`,
      description: "Consecutive study days",
      icon: Flame,
      color: "bg-orange-50 text-orange-600",
    },


    {
      title: "Study Hours",
      value: totalHours,
      description: "Per Day",
      icon: Clock3,
      color: "bg-indigo-50 text-indigo-600",
    },

  ];

  return (

    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

      {cards.map((card) => {

        const Icon = card.icon;

        return (

          <div
            key={card.title}
            className="rounded-[24px] bg-white p-6 shadow-sm hover:shadow-lg transition"
          >

            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center ${card.color}`}
            >
              <Icon size={22} />
            </div>

            <h3 className="mt-5 text-sm text-slate-500">
              {card.title}
            </h3>

            <p className="mt-2 text-4xl font-bold">
              {card.value}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {card.description}
            </p>

          </div>

        );

      })}

    </section>

  );

}

export default StatsCards;