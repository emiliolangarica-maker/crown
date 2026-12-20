import {
  finishPomodoroButton,
  pomodoroDisplay,
  startPomodoroButton,
  togglePomodoroButton,
} from "./dom.js";
import { appState } from "./state.js";
import { formatTime } from "./utils.js";

export function startPomodoro() {
  pomodoroDisplay.style.display = "flex";
  togglePomodoroButton.style.display = "flex";
  startPomodoroButton.style.display = "none";
  finishPomodoroButton.style.display = "flex";
  appState.remainingSecondsPomodoro = 10;
  appState.pomodoroPhase = "focus";
  Notification.requestPermission();
}

export function startFocus() {
  appState.pomodoroPhase = "focus";
  pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
  appState.pomodoroIntervalId = setInterval(() => {
    appState.remainingSecondsPomodoro--;
    pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
    if (appState.remainingSecondsPomodoro === 0) {
      clearInterval(appState.pomodoroIntervalId);
      appState.remainingSecondsPomodoro = 5;
      startBreak();
      if (Notification.permission === "granted") {
        new Notification("Tiempo de descanso");
      }
    }
  }, 1000);
}

export function startBreak() {
  appState.pomodoroPhase = "break";
  pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
  appState.pomodoroIntervalId = setInterval(() => {
    appState.remainingSecondsPomodoro--;
    pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
    if (appState.remainingSecondsPomodoro === 0) {
      clearInterval(appState.pomodoroIntervalId);
      appState.remainingSecondsPomodoro = 10;
      startFocus();
      if (Notification.permission === "granted") {
        new Notification("El descanso ha terminado");
      }
    }
  }, 1000);
}
