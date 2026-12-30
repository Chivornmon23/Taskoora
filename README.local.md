# Taskora — Your Study. Your Focus. Your Progress.

**A student-focused productivity platform designed to help learners organize academic responsibilities, manage assignments, track deadlines, and build better study habits.**

[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Status](https://img.shields.io/badge/Status-In%20Development-orange)](#project-status)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Overview

Managing university life can get overwhelming. Between assignments, approaching deadlines, multiple courses, and personal responsibilities, staying organized is not always easy.

**Taskora** aims to solve this problem by bringing academic task management and focused study sessions into one workspace.

Instead of switching between different applications to track assignments and manage study time, students can use Taskora to organize their work, monitor progress, and maintain a consistent study routine.

The project is being developed with scalability and practical usability in mind, starting with a React frontend and gradually expanding into a full-stack application.

## Core Features

### 1. Assignment Management
Organize academic responsibilities in one place.

- Create new assignments.
- Edit existing assignment details.
- Delete assignments.
- Track assignment completion status.
- Organize assignments by subject.

### 2. Task Prioritization
Understand what needs attention first.

- Assign priority levels: Low, Medium, and High.
- Monitor pending and completed tasks.
- Filter assignments based on their status and priority.

### 3. Deadline Tracking
Stay ahead of academic deadlines.

- Set assignment due dates.
- Identify upcoming deadlines.
- Keep track of overdue assignments.

### 4. Focus Mode
Create a more structured study routine.

- Customizable Pomodoro timer.
- Start, pause, and reset study sessions.
- Dedicated study and break intervals.
- Support for focused learning sessions.

### 5. Productivity Dashboard
Get a clearer picture of academic progress.

- Total assignments.
- Pending assignments.
- Completed assignments.
- Upcoming deadlines.
- Overall task progress.

> Features are part of the product roadmap and will be implemented progressively.

---

## Technology Stack

Taskora is being developed using modern web technologies.

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| CSS | Styling and responsive interface |
| Laravel | Backend API (planned) |
| MySQL | Database management (planned) |

### Architecture Direction

The intended architecture separates the frontend, backend, and database responsibilities.

```text
              TASKORA
                 |
        React Frontend
                 |
          HTTP / REST API
                 |
        Laravel Backend
                 |
             MySQL
```

The initial development phase focuses on React fundamentals, component architecture, state management, and user interactions.

---

## Getting Started

Follow these instructions to run the frontend locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/taskora.git
```

**2. Navigate to the project directory**

```bash
cd taskora
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the local development URL**

Vite will display a local URL in your terminal, typically:

```text
http://localhost:5173
```

---

## Project Structure

The frontend follows a component-based architecture to keep the application organized and maintainable.

```text
taskora/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   └── FocusTimer.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

The structure will evolve as additional features and backend integration are introduced.

---

## Development Roadmap

Taskora is being developed incrementally, with each phase introducing new functionality and technical concepts.

- [x] Initialize React project.
- [x] Establish initial component structure.
- [x] Implement assignment form state.
- [x] Implement controlled form inputs.
- [x] Implement task creation flow.
- [ ] Complete assignment deletion.
- [ ] Implement task completion and status updates.
- [ ] Implement assignment editing.
- [ ] Add task filtering and sorting.
- [ ] Add deadline management.
- [ ] Build productivity dashboard.
- [ ] Implement customizable Focus Mode.
- [ ] Add persistent data storage.
- [ ] Develop Laravel REST API.
- [ ] Integrate MySQL database.
- [ ] Implement user authentication.
- [ ] Deploy the full-stack application.

---

## Project Goals

Beyond building a functional productivity application, Taskora serves as a practical software development project focused on:

- Applying React concepts to a real-world application.
- Developing reusable and maintainable components.
- Understanding state management and component communication.
- Practicing CRUD operations.
- Learning frontend and backend integration.
- Designing and working with relational databases.
- Building a project suitable for a professional development portfolio.

---

## Project Status

**Currently under active development.**

The current focus is implementing the core assignment management functionality using React.

Backend development with Laravel and MySQL is planned for a later development phase.

---

## Future Vision

Taskora aims to become more than an assignment tracker.

The long-term vision is to create a centralized academic productivity workspace where students can manage their responsibilities, understand their progress, and develop consistent study habits.

**Plan smarter. Focus better. Make progress.**

---

## Author

Developed by **Mon Chivorn**

Software Development Student | Aspiring Software Developer

GitHub: [@Chivornmon23](https://github.com/Chivornmon23)

---

*Taskora — Making academic productivity more manageable, one task at a time.*