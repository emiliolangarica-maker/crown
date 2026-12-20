import {
  pomodoroButton,
  stopwatchAndTimerButton,
  stopwatchAndTimer,
  pomodoroSection,
} from "./dom.js";

showPomodoro();

pomodoroButton.addEventListener("click", () => {
  pomodoroButton.classList.add("active-filter");
  stopwatchAndTimerButton.classList.remove("active-filter");
  showPomodoro();
});

stopwatchAndTimerButton.addEventListener("click", () => {
  pomodoroButton.classList.remove("active-filter");
  stopwatchAndTimerButton.classList.add("active-filter");
  showStopwatchAndTimer();
});

function showPomodoro() {
  stopwatchAndTimer.style.display = "none";
  pomodoroSection.style.display = "flex";
}

function showStopwatchAndTimer() {
  stopwatchAndTimer.style.display = "flex";
  pomodoroSection.style.display = "none";
}
