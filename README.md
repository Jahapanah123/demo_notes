# Notes App

A clean, lightweight note-taking web application built with vanilla JavaScript, HTML, CSS, and Axios, backed by MockAPI for persistent CRUD operations.

## Features

- **Create Notes:** Add notes with a title and description.
- **Read & Display:** Automatically fetches and renders saved notes on load with a live note counter.
- **Real-Time Search:** Filter notes instantly by title.
- **Delete Notes:** Remove notes from both the UI and MockAPI backend without page reloads.

## Tech Stack

- **Frontend:** HTML5, CSS3 (Grid & Flexbox), Vanilla JavaScript (ES6+)
- **HTTP Client:** Axios (via CDN)
- **Backend:** MockAPI

## Project Structure

```text
├── index.html   # App layout and DOM elements
├── style.css    # Responsive card grid and form styling
├── script.js    # API integration, search filtering, and DOM rendering
└── README.md
