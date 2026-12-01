import { useState } from "react"
import GothicButton from "./GothicButton";
import FramedCard from "./FramedCard"

const ICONS = [ "💧", "🏃🏼‍➡️", "🏋🏼‍♂️", "🙆", "🚴‍♀️", 
    "🖥️", "✒️", "📕", "🎒", "🍎", "🛁", "🎶"
];


function HabitForm({ onAddHabit }) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Health and Fitness");
    const [goal, setGoal] = useState("31");
    const [icon, setIcon] = useState(ICONS[0]);

    function handleSubmit(event) {
         event.preventDefault();

         if (!name.trim()) return;

        onAddHabit({ name, category, goal, icon });
        setName("");
        setCategory("Health and Fitness");
        setGoal("31");
        setIcon(ICONS[0]);

    }

    return (
        <FramedCard className="habit-form-card">
            <h2>Create a New Ritual</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="habit-name">Habit Name: </label>
                <input
                    id="habit-name"
                    type="text"
                    placeholder="Habit name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
            />

            <label htmlFor="habit-category">Category: </label>
            <select
                id="habit-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="Health and Fitness">Health and Fitness</option>
                <option value="Productivity">Productivity</option>
                <option value="Hobbies">Hobbies</option>
                <option value="Self-Care">Self-Care</option>
                <option value="Work">Work</option>
                <option value="Other">Other</option>
            </select>
            
            <label htmlFor="habit-icon">Icon: </label>
            <select id="habit-icon" value={icon} onChange={(e) => setIcon(e.target.value)}>
                <option value="">Select an icon</option>
                {ICONS.map(item => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <label htmlFor="habit-goal">Goal: </label>
            <input
                id="habit-goal"
                type="number"
                placeholder="Goal (days)"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
            />
            <GothicButton type="submit">Add Your Habit</GothicButton>
        </form>

        </FramedCard>
    )
}

export default HabitForm;