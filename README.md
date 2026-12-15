# Crown 👑

**Crown** is a responsive task management application designed to help users organize their activities and manage their time through an integrated stopwatch and countdown timer.

The project combines task management, time-tracking tools, and a custom dark interface with a purple and blue visual identity.

**Live Demo:** [Crown](https://emiliolangarica-maker.github.io/crown/)

**Source Code:** [GitHub Repository](https://github.com/emiliolangarica-maker/crown)

## Features

### Task management

- Create and delete tasks.
- Mark tasks as completed or pending.
- Filter tasks by status: Pending, Completed, and All.
- Display a dynamic completion counter.
- Display contextual empty-state messages based on the active filter.
- Automatically save tasks using browser `localStorage`.

### Time management

- **Stopwatch:** Start, pause, and reset functionality.
- **Countdown timer:** Set a duration in minutes and control the countdown.
- **Visual progress:** Circular SVG progress indicator.
- **Browser notifications:** Receive a notification when the countdown finishes, subject to browser support and user permission.

### User interface

- Custom dark theme with gradients and visual effects.
- SVG icons and interactive controls.
- Modular and organized interface components.
- Responsive empty states with centered messages and adaptive task list height.
- Consistent button alignment across desktop and mobile devices.

## Responsive Design

- **Mobile (≤700px):** Single-column layout with full-width panels and a reduced empty task list height of 250px.
- **Tablet (701–1040px):** Two-column layout with adjusted spacing and a reduced empty task list height of 300px.
- **Desktop (>1040px):** Centered layout with a maximum width of 1000px and a standard task list height of 425px.
- Consistent bottom spacing across screen sizes.

## Technologies

| Technology      | Purpose                                 |
| --------------- | --------------------------------------- |
| HTML5           | Application structure                   |
| CSS3            | Styling, layouts, and responsive design |
| JavaScript      | Application logic and DOM manipulation  |
| SVG             | Icons and timer visualization           |
| Web Storage API | Local task persistence                  |
| Vitest          | Automated testing                       |

## Project structure

```text
crown/
├── assets/
│   ├── background.webp
│   ├── crown-logo.png
│   └── favicon.webp
│
├── js/
│   ├── dom.js
│   ├── main.js
│   ├── state.js
│   ├── stopwatch.js
│   ├── storage.js
│   ├── tasks.js
│   ├── timer.js
│   ├── utils.js
│   └── utils.test.js
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── style.css
```

## Getting started

### Browser requirements

- A recent version of a modern web browser (Chrome, Firefox, Edge, or Safari).

### Use Crown

Open the [Live Demo](https://emiliolangarica-maker.github.io/crown/). No installation is required.

### Run locally

**Prerequisites:**

- Node.js and npm (required for installing development dependencies and running tests).
- A local development server, such as VS Code Live Server.

**Clone the repository:**

```bash
git clone https://github.com/emiliolangarica-maker/crown.git
```

**Navigate to the project directory:**

```bash
cd crown
```

**Install dependencies:**

```bash
npm install
```

Open the project using a local development server.

### Running tests

Execute the configured test suite:

```bash
npm test -- --run
```

## Data persistence

Crown uses the browser's `localStorage` to preserve task information between sessions.

Task data is stored locally in the browser and is not synchronized between devices or browsers.

## Author

**Emilio Langarica**

Software Development Engineering Student

---

_Built as a personal project to practice frontend development, JavaScript modularization, DOM manipulation, and responsive interface design._
