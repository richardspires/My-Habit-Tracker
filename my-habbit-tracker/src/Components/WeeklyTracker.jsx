import { getTodayKey } from "../App";

const weekDays = ["Mn", "Tu", "Wd", "Th", "Fr", "St", "Sn"]

export default function WeeklyTracker ({
    completedDates = [],
    weekDates = []
}) {
    const completed = new Set(completedDates)
    const today = getTodayKey()

    const total = weekDates.filter( (date) =>
        completed.has(date)
    ).length;
    
    const percentage = Math.round((total / 7) * 100);

    return (
        <div className="week-tracker">
            <div className="week-label">
                <span>Weekly Progress</span>
                <span>{total} / 7 days</span>
            </div>

            <div className="week-grid">
                {weekDates.map((date, index) => {
                    const done = completed.has(date)
                    const isToday =
                     date === today;
                    
                    return (
                    <div className="week-day" key={date}>
                            <span className="day-label">
                                {weekDays[index]}
                            </span>

                    <div
                    className={`day-box ${done ? "completed" : ""} ${isToday ? "today" : ""}`}
                    title={date}
                    aria-label={`${date}: ${done ? "completed" : "not completed"}`}
                    >
                                {done ? "✔️" : "."}
                    </div>
                        </div>);
                    })}
            </div>

            <div className="progess-tracker">
                <div className="progress-fill"
                style={{ width: `${percentage}%` }} />
            </div>

        </div>
    )
}
