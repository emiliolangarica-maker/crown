import { pomodoroDisplay, startPomodoroButton } from "./dom.js";
import { appState } from "./state.js";
import { formatTime } from "./utils.js";

startPomodoroButton.addEventListener("click", () => {
  pomodoroDisplay.style.display = "flex";
  startPomodoroButton.style.display = "none";
  Notification.requestPermission();
  startFocus();
});

function startFocus() {
  appState.remainingSecondsPomodoro = 10;
  pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
  appState.pomodoroIntervalId = setInterval(() => {
    appState.remainingSecondsPomodoro--;
    pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
    if (appState.remainingSecondsPomodoro === 0) {
      clearInterval(appState.pomodoroIntervalId);
      startBreak();
      if (Notification.permission === "granted") {
        new Notification("Tiempo de descanso");
      }
    }
  }, 1000);
}

function startBreak() {
  appState.remainingSecondsPomodoro = 5;
  pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
  appState.pomodoroIntervalId = setInterval(() => {
    appState.remainingSecondsPomodoro--;
    pomodoroDisplay.textContent = formatTime(appState.remainingSecondsPomodoro);
    if (appState.remainingSecondsPomodoro === 0) {
      clearInterval(appState.pomodoroIntervalId);
      startFocus();
      if (Notification.permission === "granted") {
        new Notification("El descanso ha terminado");
      }
    }
  }, 1000);
}
