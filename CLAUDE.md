# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A simple Kanban-style Todo List web application with three columns: 할일 (To Do), 진행중 (In Progress), 완료 (Done).

## Tech Stack

- Pure HTML/CSS/JavaScript (no frameworks)
- LocalStorage for data persistence

## Architecture

- `index.html` - Main HTML structure with three-column Kanban board layout
- `style.css` - Styling with CSS Grid layout, responsive design, drag-and-drop visual feedback
- `script.js` - Application logic including:
  - Task CRUD operations
  - State management with `tasks` array
  - LocalStorage persistence (`saveTasks`, `renderTasks`)
  - HTML5 Drag and Drop API implementation

## Running the App

Open `index.html` directly in a browser. No build step or server required.
