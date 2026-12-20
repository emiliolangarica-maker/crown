import { loadTasks } from "./storage.js";

// APPLICATION STATE

export const appState = {
  activeFilter: "pending",
  tasks: loadTasks(),
  elapsedSeconds: 0,
  stopwatchIntervalId: null,
  totalSeconds: 0,
  remainingSeconds: 0,
  timerIntervalId: null,
  pomodoroIntervalId: null,
  remainingSecondsPomodoro: 0,
  pomodoroPhase: null,
};
