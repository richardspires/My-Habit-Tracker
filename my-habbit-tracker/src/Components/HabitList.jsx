
import { getTodayKey } from "../App";
import HabitCard from "./HabitCard";

export default function HabitList({ habits = [], onDelete, getStreak, weekDates, getLongestStreak, onToggleToday, onDeleteNote, onAddNote }) {
    if (habits.length === 0) {
        return (
            <div className="habit-list">
                <span>No habits added yet. Start by adding a new habit!</span>
                <h3>Your sanctuary awaits.</h3>
                <p>Please add a habit to start tracking your progress.</p>
            </div>
        );
    }

    const today = getTodayKey();

    return (
        <section className="habit-list">
            {habits.map((habit) => {

                const completedToday = (habit.completedDates ?? []).includes(today);
               return (
                <HabitCard
                    key={habit.id}
                    habit={habit}
                    onDelete={onDelete}
                    onDeleteNote={onDeleteNote}
                    onAddNote={onAddNote}
                    currentStreak={getStreak(habit)}
                    weekDates={weekDates}
                    longestStreak={getLongestStreak(habit)}
                    completedToday={completedToday}
                    onToggleToday={() => onToggleToday(habit.id)}
                />
               );
            })}
        </section>
    );
}