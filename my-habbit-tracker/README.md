# The Habit Sanctuary
A gothic-themed habit and wellness tracker built with React and Vite. You can add daily habits you want to build, mark them complete each day,and watch your progress go up with streaks. Your data is saved in the browser,habits stats stays after a refresh. The project is in my-habbit-tracker folder.

## Live Demo
https://my-habit-tracker-sepia-two.vercel.app

## How it works
- App holds the list of habits in state of habits and passed data and handler functions down to child components as props
- each habit stores a list of completed dates instead of a single streak number. The current and longest streak are calaculated from those dates
- useEffect is use to save habits to localstorage when change

## Features List
- Add habits: choose name,icon category and goal (in days). Empty and whitespace name are rejected
- Marked Complete/undo: mark a habit done for today or undo the mistakes
- Streaks: each habit shows current and longest streak
- weekly tracker: a monday to sunday tracker to see what days are done, with progress bar
- Stats panel: total habits you have, total of completions, best streak and habits done today
- Delete habits: to get rid of unwanted habits
- Notes: Small dated notes for the day
- Goal progress bar: shows how close you are to your goal

## How to get started

## Requirement:
  - visual studio code or any Terminal app
  - Node.js 18 or newer
  - npm (come with Node.js)
  - Git from [git-scm.com]

## Install and Run in Terminal

### Before you start

 need to install:

 - Node.js (18 or newer) go to (https://nodejs.org). what run the project.
 - Git got to (https://git-scm.com). It downloads the project

 TO check if installed, open a terminal up and run these.

 node --version
 git --version

 ### step 1. Download the project


## Install and Run in Terminal:
 1. Clone the Repository

 git clone https://github.com/richardspires/My-Habit-Tracker.git

 this copies the project into a new floder called My-Habit-Tracker.git`

 ### Step 2. Go into the project folder

cd My-Habit-Tracker/my-habbit-tracker

cd means "change directory". The app is inside the my-habbit-tracker folder, so you must be in it before the next steps, or you'll get a package.json not found error.

### step 3. Install the dependencies

npm install

This downloads the libraries the app needs.

### Step 4. Start the app

npm run dev

When ready the terminal should say Local: http://localhost:5173/

### step 5. Open the app

copy the that local host to your browser (to stop the app Ctrl + c in terminal)

THe Habit Sanctuary should pop up in your browser

### Troubleshooting

- package.json not found: you're in the wrong folder Repeat Step 2.
- git or node is not recognized: install it from the links above, then close and reopen the terminal.
- if page won't load: make sure the terminal is still running npm run dev

## Dependencies
 All dependencies are listed in package.json and installed by npm install

## Packages and purpose
 - react:	UI components and state
 - react-dom:	Renders React in the browser

## Development tools
 - vite
 - @vitejs/plugin-react
 - jsdom
 - vitest

## Other scripts commands
 - npm run build: creats a production build in dist/
 - npm run preview: previews the production build locally

## Clear Saved Data
 Habits are saved in the browser under the key habits-tracker-data. To reset:
 1. open the app in the browser and press F12
 2. click the Console tab
 3. Run localStorage.removeItem("habits-tracker-data")
 4. Refresh the page. The default habits comes back as well

## Deployment
Vercel and Netlify let you host static websites for free (This app is static)

## Vercel
 1. Push the project to GitHub
 2. Go to Vercel.com and sign in then click ADD NEW > PROJECT
 3. import your repository
 4. Set the Root Directory to my-habbit-tracker, Because the project is inside that folder.
 5. Vercel detects Vite automatically. Keep the defaults (build command npm run build, output directory dist)
 6. click deploy.

## Netlify
 1. Push the project to GitHub.
 2. Go to netlify.com and click Add new site > import an existing project
 3. select your repository.
 4. set the build command to npm run build and the publish directory to dist
 5. click deploy site.

## AI Help and Tests

## Screen Shots Of AI Used

1. Weekly Tracker
![Weekly Tracker prompt](ai-screenshots/01-weekly-tracker.jpeg)

2. Stats Bar Error
![Stats Bar Error prompt](ai-screenshots/02-stats-bar-error.jpeg)

3. Undefined Errors
![Undefined Errors prompt](ai-screenshots/03-undefined-error.jpeg)

4. Finding Any Additional Errors in App.jsx
![Finding Any Additional Errors prompt](ai-screenshots/04-finding-app-errors.jpeg)

5. Fixed All Errors that AI Suggest For My Add Habit Button      
![Fixed All Errors that AI Suggest For My Add Habit Button prompt](ai-screenshots/05-add-habit-fixes.jpeg)

<<<<<<< HEAD
6. Improving my note component
![Improving my note component prompt](my-habbit-tracker/ai-screenshots/06-Improve-notes.jpeg)
=======
6. Improving my note componet
![Improving my note componet prompt](ai-screenshots/06-Improve-notes.jpeg)
>>>>>>> 847295281299950486bb0bf53098a78921965917

## What I build
The app idea, structure, the components, styling, logic, and default habits


## What AI Help With
Explained errors, pointed out bug, suggested fixes. ( That I applied and test every fixed myself )

 - Syntax errors in WeeklyTracker: AI explained why the function declaration and the aria-label quotes broke the build, suggest export default function and {…} for the dynamic attributes
     - ex: 
         - AI found that I wrote getTodayKey without parentheses, so it held the function instead of today's date. Changing it to getTodayKey() fixed it.

 - Undefined errors StatsPanel: Traced cannot read properties of undefined ( reading ‘filter’) to mismatched prop, so more spelling errors
    
   - ex: 
    - function StatsPannel({ habits = [], totalCompletions = 0, bestStreak = 0,}) If the parent passes nothing, habits becomes an empty array, so .filter and .length work and the component shows zeros instead of crashing

 - Scope bug in Habit lists: Ai explain why completesToday was out of scope. My map. had two different arrangements instead of one function.


 - Debugging App.jsx and My Math: I had few different errors because I forgot a part of a function and spelling errors that created bugs
    
   - ex:
    - the milliseconds-per-day constant was off by a factor of 10 (864000000 instead of 86400000), and that calculateCurrentStreak read the wrong end of the sorted array.

 - Typos and mismatched props: I had a lot of spelling errors , missing words, mismatched props

   - ex: 
      - weekDates to weeksDates, onDeleteHabit to OnDelete on my HabitCard.jsx

 - Improving my note componet: I had it set up for just alerts then they got thrown out but I want the notes save to the local storage and stay. AI showed me how I can change to local storage.

   - ex:
   - import { useState, useEffect } from "react";
     const NOTES_KEY = "habits-tracker-notes";
     function loadNotes() {  try { const saved = localStorage.getItem(NOTES_KEY);  if (!saved) return [];   const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return []; return parsed.filter((note) => note && typeof note === "object" && typeof note.id === "string" &&
        typeof note.text === "string" );} catch (error) { console.error("Could not load notes:", error); return []; }

## What AI Got Wrong
- It told me to pass totalCompletions to StatsPannel without telling me to define that variable in App, which caused a ReferenceError
- Some suggestions went beyond what I asked for, and I decided what to keep

## Test
- Adding Habits: I manually tested when you add a habit with the add habit button. I made sure all new habits habit fresh stats, current date/day, correct icon and category was selected. 

- Preventing empty habit submit:  Also made sure you cant add negative goal value and blank name habit. I did this by clicking add habit with blank name nothing happens.

- Incrementing habit progress: I manually clicked the marked completed button and check if the weekly/day box is checked, the current streak adds by one. Also checked if the 0/7 update is data by one. For the longest streak I did something different, I clicked the marked completed for Tuesday and Wednesday and didn’t work, so Thursday I applied some fixes and test for Friday see if the streak goes up. Still didn’t work so I had AI held debugged it and help fix it. Then test on that Saturday and it work. Then for testing the decrease for values, I deleted all habits and see every stat on that status bar go too 0. 

- Display Habit On The Page: I add default habits that will show up first then the message that states that you have no habit add a habit please. I checked the message works by deleting all habits and see if it show. Then rest the local data and the default habits shows back up. Also got tested when I tested the add habit button and new habit display.

- Saving and Loading Data: I tested this  refreshing the browser and got test when I exit the terminal and had to rest the host. With both of those my stats and habits stayed. Another test that show it save if the notes saved for each different date with a new date.

- Test all Button and Forms: I manually made sure all buttons work  the marked/unmarked first, then I moved on the add habits again what tested the add form worked as well, after that I checked the delete button work by getting ride of the new habit I created. Then last test was the click here for notes, I made sure when clicked the note message box pop up, then check the submit note button work by writing a test massage in the box and hit the submit button to see the note pops up in the note selection.
