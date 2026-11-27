The Habit Sanctuary
A gothic-themed habit and wellness tracker built with React and Vite. Where you can add dailys habits you want to build, can mark them complete
each day, and watch your progress go up with streaks. Your data is saved in the browser, stats stays after a refresh.

How it works
-app holds the list of habist in state of habits and passed data and handler functions down to child components as props
-each habit stores alist of completed dates instead of a single astreak number. current and longest streak comes from the completed dates
-useEffect use to save habits to local storage

Features List
-Add habits: choose name,icon category and goal time (in days). Empty and white space name are rejected
-Marked Complete/undo: Marks down you are down or undo if you mess up
-Streaks: each habit shows current and longest streak
-weekly tracker: a monday to sunday tracker so see what day you are on, with progress bar
-Stats panel: total habits you have, total of completion, best streak and habits done today
-Delete habits: to git rid of unwanted habits
-Notes: Small notes for the day

How to get started
 requirement:
  -visual studio code or any Terminal app
  -Node.js 18
  -npm (come with Node.js)

Install and Run:
 #1 Clone the Repository
 -git colone <repo - url>
 cd my-habbit-tracker

 #2 Install Dependincies
 -npm install

 #3 Start the development server
 -npm run dev 

 Open the adress shown in tyhe treminal (usually http://localhost)
   (no environment variables or api keys are needed)

Dependencies
 All dependencies are listed in package.json and installed by npm install

Development tools
 -vite
 -@vitejs/plugin-react
 -jsdom
 -React
 -CSS

 -Packages and purpose
 react: Ui components and state
 react-dom: Renders React in the browser

Other scripts commands
 -nmp run build : creats a productio  build in dist/
 -nmp previews the production build locally
 -localStorage.removeItem("habits-tracker-data"): to clear your local data and then refresh the browser 

Deployment
Vercel and Netlify let you host static websites for free (This app is static)

Vercel
 1- Push the project to GitHub
 2- Go to Vercel.com and sign in then click ADD NEW> PROJECT
 3- import your repository
 4- Vercel detects Vite automatically. Keep the defualts (buiild command npm run build, output directoy dist)
 5- click deploy.

Netlify
 1- Push the project to GitHub
 2- Go to netlify.com and click Add new site > import an existing project
 3- select your repository
 4- set the build command to npm run build and the publish directory to dist
 5- click deploy site.

AI Help and Tests

Screen Shots Of AI Used

1.Weekly Tracker
![Weekly Tracker prompt](my-habbit-tracker/Ai- screenshots/weekly tracker ai prompt.jpeg)

2.Status bar Error
![Status bar Error prompt](my-habbit-tracker/Ai- screenshots/stats bar error.jpeg)

3.Undefined Errors
![Undefined Errors prompt](my-habbit-tracker/Ai- screenshots/undefinded error.jpeg)

4.Finding Any Additional Errors in App.jsx
![Finding Any Additional Errors in App.jsx prompt](my-habbit-tracker/Ai- screenshots/finding errors for app.jsx.jpeg)

5.Fixed All Errors that AI Suggest For My Add Habit Button      
![Fixed All Errors that AI Suggest For My Add Habit Button prompt](my-habbit-tracker/Ai- screenshots/fixed now habit button needed fixed.jpeg)

What I build
The app idea, structure, the components, styling, logic, and default habits


What Al helped with
Explained errors, point out bug, suggested fixes. ( applied and test myself )

 -Syntax errors in Weekly tracker : Explain why the function declaration and the aria-label quotes broke the build, suggest export default function and {…} for the dynamic attributes
 -Undefined errors Stats Panel : Traced cannot read properties of undefined ( reading ‘filter’) to mismatch prop, so more spelling errors

 -Scope bug in Habit lists: explain why completesToday was out of scope. Map. Had two arrangements instead of one function.
    (ex): function StatsPannel({ habits = [], totalCompletions = 0, bestStreak = 0, habit = [] is if the parent passes nothing, habits becomes an empty array, so .filter and .length work and the component renders zeros instead of crashing

 -Debugging App.jsx  and Help With My Math: I had few different errors because I forgot a part of my function and spelling errors that created bugs
    (ex): Found that the milliseconds-per-day constant was off by a factor of 10 (864000000 instead of 86400000), and that calculateCurrentStreak read the wrong end of the sorted array.

 -Typos : I had a lot of spelling errors , missing words, miss matching prop
  (ex) weekDates to weeksDates, onDeleteHabit to OnDelete on your HabitCard.jsx


What AI Got Wrong
-It told me to pass totalCompletions to StatsPannel without telling me to define that variable in App, which caused a ReferenceError
-Some suggestion went beyond what I asked for, and I decided what to keep

Test
-Adding Habits: I manually tested when you add a habit with the add habit button. I made sure all new habits habit fresh stats, current date/day, correct icon and category was selected. 

-Preventing empty habit submit:  Also made sure you cant add negative goal value and blank name habit. I did this by clicking add habit with blank name nothing happens.

-Incrementing habit progress: I manually clicked the marked completed button and check if the weekly/day box is checked, the current streak adds by one. Also checked if the 0/7 update is data by one. For the longest streak I did something different, I clicked the marked completed for Tuesday and Wednesday and didn’t work, so Thursday I applied some fixes and test for Friday see if the streak goes up. Still didn’t work so I had AI held debugged it and help fix it. Then test on that Saturday and it work. Then for testing the decrease for values, I deleted all habits and see every stat on that status bar go too 0. 

-Display Habit On The Page: I add default habits that will show up first then the message that states that you have no habit add a habit please. I checked the message works by deleting all habits and see if it show. Then rest the local data and the default habits shows back up. Also got tested when I tested the add habit button and new habit display.

-Saving and Loading Data: I tested this  refreshing the browser and got test when I exit the terminal and had to rest the host. With both of those my stats and habits stayed. Another test that show it save if the notes saved for each different date with a new date.

-Test all Button and Forms: I manually made sure all buttons work  the marked/unmarked first, then I moved on the add habits again what tested the add form worked as well, after that I checked the delete button work by getting ride of the new habit I created. Then last test was the click here for notes, I made sure when clicked the note message box pop up, then check the submit note button work by writing a test massage in the box and hit the submit button to see the note pops up in the note selection.