import { getTodayKey } from "../App";
import FramedCard from "./FramedCard";

function StatsPannel({
    habits = [],
    totalCompletions = 0,
    bestStreak = 0
}) {
    const totalHabits = habits.length;
    const today = getTodayKey();

    const completedToday = habits.filter((habit) =>
        (habit.completedDates ?? []).includes(today)
    ).length;

    const stats =[
        {
            icon: "⚰️",
            value: totalHabits,
            label: "TOTAL HABITS"
        },
        {
            icon: "🎯",
            value: totalCompletions,
            label: "TOTAL COMPLETIONS"
        },
        {
            icon: "🔥",
            value: bestStreak,
            label: "BEST STREAK"
        },
                {
            icon: "✔️",
            value: completedToday,
            label: "DONE TODAY"
        }
    ];

    return(
        <section className="stats-grid">
            {stats.map((stat) => (
                <FramedCard
                 key={stat.label}
                 className="stat-card"
                 >
                    <span className="stat-icon">
                        {stat.icon}
                    </span>

                    <strong>{stat.value}</strong>

                    <span>{stat.label}</span>
                 </FramedCard>
            ))}
        </section>
    );
}

export default StatsPannel;