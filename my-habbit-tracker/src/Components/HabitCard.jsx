import FramedCard from "./FramedCard";
import GothicButton from "./GothicButton";
import WeeklyTracker from "./WeeklyTracker"
import Notes from "./Notes";

function HabitCard({
    habit,
    weekDates = [],
    currentStreak = 0,
    longestStreak = 0,
    completedToday,
    onToggleToday,
    onAddNote,
    onDeleteNote,
    onDelete,
}) {
    const completedThisWeek = (habit.completedDates ?? []).filter(
        (date) => weekDates.includes(date)
    ).length;

    const completedTotal = new Set(habit. completedDates ?? []).size;
    const goal = Number(habit.goal) > 0 ? Number(habit.goal) : 0;
    const goalPercent = goal ? Math.min(100, Math.round((completedTotal / goal) * 100)) : 0;
    const goalReached = goal > 0 && completedTotal >= goal;

    return (
       < FramedCard className="habit-card">
        <div className="habit-heading">
            <div className="habit-identity">
                <span className="habit-icon">{habit.icon}</span>

                <div className="habit-name-goal">
                    <h3>{habit.name}</h3>
                    <p>{habit.goal ? `${habit.goal}-day goal` : "Daily habit"}</p>
                </div>

                <div className="habit-category">
                    <h3>{habit.category}</h3>
                </div>
            </div>

            <div className="streak-display">
                <strong> {currentStreak}</strong>
                <span>CURRENT DAY STREAK</span>
            </div>
        </div>

        <div className="streak-details">
            <span> Longest streak: {longestStreak} days</span>
        </div>
        
        {goal > 0 && (
            <div className="goal-progress">
                <div className="glabel">
                <span>Goal Progress</span>
                <span>{Math.min(completedTotal, goal)} / {goal} days</span>
                </div>

            <div className="gbar"
                 role="progressbar"
                 aria-valuemin={0}
                 aria-valuemax={goal}
                 aria-valuenow={Math.min(completedTotal, goal)}
                 aria-label={`${habit.name} goal progress`}>
                    <div className="goal-fill" style={{ width: `${goalPercent}%`}} />
                 </div>

                 {goalReached && (
                    <p className="goal-done">COMPLETED THE RITUAL WELL DONE</p>
                 )}
            </div>
        )}

        <WeeklyTracker
          completedDates={habit.completedDates}
          weekDates={weekDates}
        />

        <div className="habit-footer">
            <span>
                {completedThisWeek} of 7 completed
            </span>

            <GothicButton onClick={onToggleToday}>
                {completedToday
                ? "Undo Today"
                : "Mark Completed"}
            </GothicButton>

            <GothicButton onClick={() => onDelete(habit.id)}>
                Delete
            </GothicButton>
        </div>

        {completedToday && (
            <p className="completed-message">
                Today's ritual is complete.
            </p>
        )}

        <Notes 
         notes={habit.notes ?? []}
         onAddNote={(text) => onAddNote?.(habit.id, text)}
         onDeleteNote={(noteId) => onDeleteNote?.(habit.id, noteId)}
        />


       </FramedCard>
    );
}




export default HabitCard;  