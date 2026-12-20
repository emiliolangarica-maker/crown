import {
  finishPomodoroButton,
  pomodoroDisplay,
  startPomodoroButton,
  togglePomodoroButton,
} from "./dom.js";
import { appState } from "./state.js";
import { formatTime } from "./utils.js";

startPomodoroButton.addEventListener("click", () => {
  pomodoroDisplay.style.display = "flex";
  togglePomodoroButton.style.display = "flex";
  startPomodoroButton.style.display = "none";
  finishPomodoroButton.style.display = "flex";
  appState.remainingSecondsPomodoro = 10;
  Notification.requestPermission();
  startFocus();
});

function startFocus() {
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

function startBreak() {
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

let isPomodoroPaused = false;

togglePomodoroButton.addEventListener("click", () => {
  if (isPomodoroPaused === false) {
    clearInterval(appState.pomodoroIntervalId);
    togglePomodoroButton.textContent = "Reanudar";
  } else {
    togglePomodoroButton.textContent = "Pausar";
    if (appState.pomodoroPhase === "focus") {
      startFocus();
    } else {
      startBreak();
    }
  }
  isPomodoroPaused = !isPomodoroPaused;
});

finishPomodoroButton.addEventListener("click", () => {
  clearInterval(appState.pomodoroIntervalId);
  appState.pomodoroPhase = null;
  pomodoroDisplay.style.display = "none";
  togglePomodoroButton.style.display = "none";
  startPomodoroButton.style.display = "flex";
  finishPomodoroButton.style.display = "none";
  isPomodoroPaused = false;
  togglePomodoroButton.textContent = "Pausar";
});
