import {
  timerMinutesInput,
  timerDisplay,
  timerPlayIcon,
  timerPauseIcon,
  timerInputContainer,
  resetTimerButton,
  timerRingProgress,
  timerRing,
  stopwatchAndTimer,
} from "./dom.js";
import { appState } from "./state.js";
import { formatTime } from "./utils.js";

export function startTimer() {
  if (appState.remainingSeconds === 0) {
    const minutes = Number(timerMinutesInput.value);

    if (!Number.isInteger(minutes) || minutes <= 0) {
      return;
    }

    appState.remainingSeconds = minutes * 60;
    timerRing.style.display = "flex";

    timerMinutesInput.value = "";
    appState.totalSeconds = appState.remainingSeconds;
  }
  updateTimerPanel(true);
  timerDisplay.textContent = formatTime(appState.remainingSeconds);
  appState.timerIntervalId = setInterval(function () {
    appState.remainingSeconds--;

    const percent =
      ((appState.totalSeconds - appState.remainingSeconds) /
        appState.totalSeconds) *
      100;
    timerRingProgress.setAttribute("stroke-dasharray", `${percent} 100`);
    timerDisplay.textContent = formatTime(appState.remainingSeconds);

    if (appState.remainingSeconds === 0) {
      resetTimer();
      if (Notification.permission === "granted") {
        new Notification("Temporizador", {
          body: "Tiempo terminado",
        });
      }
    }
  }, 1000);
}

export function pauseTimer() {
  clearInterval(appState.timerIntervalId);
  appState.timerIntervalId = null;
}

export function resetTimer() {
  pauseTimer();
  appState.remainingSeconds = 0;
  timerDisplay.textContent = "0:00";
  timerPlayIcon.style.display = "flex";
  timerPauseIcon.style.display = "none";
  timerDisplay.style.display = "none";
  timerInputContainer.style.display = "flex";
  resetTimerButton.style.visibility = "hidden";
  timerRing.style.display = "none";
  timerRingProgress.setAttribute("stroke-dasharray", "0 100");
  updateTimerPanel(false);
}

export function updateTimerPanel(isTimerVisible) {
  const timerHasStarted = appState.remainingSeconds > 0;

  stopwatchAndTimer.classList.toggle(
    "timer-expanded",
    isTimerVisible && timerHasStarted,
  );
}
