# Task Manager (React, no build)

A minimal task management frontend built with HTML, CSS, JavaScript, and React (via CDN). No build tools required.

## Run

Just open `index.html` in your browser.

## Features
- Add, toggle complete, delete tasks
- Filter: All / Active / Completed
- Search by title
- Persist tasks to `localStorage`

## Structure
- `index.html` — app shell, loads React and Babel (for JSX in dev)
- `styles.css` — basic styling
- `src/app.jsx` — React app code

> Note: Babel standalone is for development/demo purposes. For production, consider bundling with Vite and removing Babel-in-browser.
