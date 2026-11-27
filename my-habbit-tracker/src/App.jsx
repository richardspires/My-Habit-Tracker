import { useState } from 'react'
import { useEffect } from 'react';
import Header from "./Components/Header";
import HabitForm from "./Components/HabitForm";
import HabitList from "./Components/HabitList";
import StatsPannel from "./Components/StatsPannel";
import Footer from "./Components/Footer";

const STORAGE_KEY = "habits-tracker-data";
const DAYS_MD = 24 * 60 * 60 * 1000;


import './App.css'

  const contorlHabits = [
    {id:1, 
     name: "Drink Water",
     icon: "💧",
     category: "Health and Fitness",
     completedDates: [],
     notes: [],
     goal: 31
    },
    {id:2, 
     name: "Walk or Run",
     icon: "🏃🏼‍➡️",
     category: "Health and Fitness",
     completedDates: [],
     notes: [],
     goal: 31
    },
    {id:3, 
     name: "Workout",
     icon: "🏋🏼‍♂️",
     category: "Health and Fitness",
     completedDates: [],
     notes: [],
     goal: 31
    },
    {id:4, 
     name: "Read a book for 30 minutes",
     icon: "📕",
     category: "Self-Care",
     completedDates: [],
     notes: [],
     goal: 31
    },
    {id:5, 
     name: "Code for 45 minutes",
     icon: "🖥️",
     category: "Hobbies and Work",
     completedDates: [],
     notes: [],
     goal: 31
    },
    {id:6, 
     name: "Draw for 20 minutes",
     icon: "✒️",
     category: "Hobbies and Work",
     completedDates: [],
     notes: [],
     goal: 31
    },
  ]; 


function getTodayKey() {
  const today = new Date();
  
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}


// currentweek function
function dateToNumber(dateData) {
  if(typeof dateData !== "string") return NaN;
  const [year, month, day] = dateData.split('-').map(Number)
  return Date.UTC(year, month - 1, day);
}

function getValidDates(habit){
  const dates = Array.isArray(habit.completedDates) ? habit.completedDates : [];
  return [...new Set(dates.filter((d) => !Number.isNaN(dateToNumber(d))))]
}

function getCurrentWeek() {
  const today = new Date();
  
  const monday=new Date(today.getFullYear(),today.getMonth(),today.getDate());

  const day = monday.getDay();
  
  monday.setDate(monday.getDate() + (day === 0 ? -6 : 1 - day));

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });
}

// currentstreak function
function calculateCurrentStreak(habit) {
  const dates = getValidDates(habit).sort((a, b) => dateToNumber(b) - dateToNumber(a));
  if( dates.length === 0) return 0;

  const daysSinceNewest =
  (dateToNumber(getTodayKey()) - dateToNumber(dates[0])) / DAYS_MD;
   if( daysSinceNewest > 1 || daysSinceNewest < 0) return 0;

  let streak = 1;

  for (let i = 1; i < dates.length; i++) {
    const gap = (dateToNumber(dates[i - 1]) - dateToNumber(dates[i])) / DAYS_MD;

    if (gap === 1) streak++; 
    else break;
  }

  return streak;
}

//longetst streak function
function calculateLongestStreak(habit) {
  const dates = getValidDates(habit).sort((a, b) => dateToNumber(a) - dateToNumber(b));

  if (dates.length === 0) return 0;

  let longestStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < dates.length; i++) {
    const currentDate = dates[i];
    const previousDate = dates[i - 1];

    if ((dateToNumber(currentDate) - dateToNumber(previousDate)) / DAYS_MD === 1) {
      currentStreak++;
    } else {
      longestStreak = Math.max(longestStreak, currentStreak);
      currentStreak = 1;
    }
  }

  return Math.max(longestStreak, currentStreak);
}

//load saved habits or default habits function
function loadSavedHabits() {
  try {
    const savedHabits = localStorage.getItem(STORAGE_KEY);
    if (!savedHabits) {
      return contorlHabits 
    }

    const parsedHabits = JSON.parse(savedHabits);

    if(!Array.isArray(parsedHabits)) return contorlHabits ;
    
    return parsedHabits.filter((habit) => habit && typeof habit === 'object' && 'id' in habit && 'name' in habit && Array.isArray(habit.completedDates) && 'goal' in habit);
  } catch (error) {
    console.error("Error loading saved habits:", error);
  }
  return contorlHabits ;
}

function App() {
  const [habits, setHabits] = useState(loadSavedHabits);

  const weekDates = getCurrentWeek();

  // save habist when change
  useEffect(() => {
    try{
    localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(habits)
  );
} catch (error) {
  console.error("Could not save habits:", error);
}
  }, [habits]
 );

  // add new habits
 function addHabits(newHabit) {
  const goal = Number.parseInt(newHabit.goal, 10);

  const habit = {
    id: crypto.randomUUID?.() ?? String(Date.now()),
    name: newHabit.name,
    icon: newHabit.icon,
    category: newHabit.category,
    completedDates: [],
    notes: [],
    goal: Number.isNaN(goal) || goal < 1 ? 31 : goal
  }
  setHabits(prev => [...prev, habit]);
 }

   // add note
 function addNote(habitId, text) {
  const note = {
    id: crypto.randomUUID?.() ?? String(Date.now()),
    date: getTodayKey(),
    text,
  };
  setHabits((prev) =>
   prev.map((habit) => 
    habit.id === habitId
      ? {...habit, notes: [...(habit.notes ?? []), note]}
    : habit )
  );
 }

// delete note
function deleteNote(habitId, noteId) {
  setHabits((prev) =>
   prev.map((habit) =>
    habit.id === habitId
    ? {...habit, notes: (habit.notes ?? []).filter((n) => n.id !== noteId)}
    : habit
   )
  );
}

  // delete habits
 function deleteHabits(habitId) {
  setHabits(prev => prev.filter((habit) => habit.id !== habitId));
 }

  // toggle completion for today
 function toggleCompletion(habitId) {
  const todayKey = getTodayKey();
  setHabits((prevHabits) =>
    prevHabits.map((habit) => {
      if (habit.id === habitId) {
        const isCompletedToday = habit.completedDates.includes(todayKey);
        const updatedCompletedDates = isCompletedToday
          ? habit.completedDates.filter((date) => date !== todayKey)
          : [...habit.completedDates, todayKey];

        return { ...habit, completedDates: updatedCompletedDates };
      }
      return habit;
     })
   );
 };

 //total completed habits(
 const totalCompletions = habits.reduce(
  (sum, habit) => sum + habit.completedDates.length, 0);

  // best streak across all habits
 const bestStreak = habits.reduce(
  (best, habit) => 
    Math.max(best, calculateLongestStreak(habit)),
  0
 );



  return (
    <div className='app-container'>
      {/* Header */}
      <Header />
      <main>
        <section className='welcome-section'>
          <h2>Welcome to your Habit Sanctuary!</h2>
          <p>Small Rituals, Big Changes!! - Monitor your progress, and Achieve your goals!</p>
        </section>

      {/* Stats Pannel */}
      <StatsPannel habits={habits} totalCompletions={totalCompletions} bestStreak={bestStreak} />

      {/* Habits Section */}
      <section className="habits-section">

      {/* Habit List */}
      <HabitList habits={habits} onDelete={deleteHabits} onToggleToday={toggleCompletion} weekDates={weekDates} getStreak={calculateCurrentStreak} getLongestStreak={calculateLongestStreak} onAddNote={addNote} onDeleteNote={deleteNote} />
      </section>

      {/* add habit form */}
      <section className="form-section">
      <HabitForm onAddHabit={addHabits} />
      </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );

};
export { getTodayKey, getCurrentWeek, calculateCurrentStreak, calculateLongestStreak, STORAGE_KEY, contorlHabits, loadSavedHabits, };

export default App;