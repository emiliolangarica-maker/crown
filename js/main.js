import {
  completedFilterButton,
  allFilterButton,
  pendingFilterButton,
  stopwatchFilterButton,
  stopwatchForm,
  resetStopwatchButton,
  timerFilterButton,
  timerForm,
  resetTimerButton,
  taskForm,
  timerPlayIcon,
  timerPauseIcon,
  timerInputContainer,
  timerDisplay,
  timer,
  stopwatch,
  stopwatchPlayIcon,
  stopwatchPauseIcon,
  startPomodoroButton,
  togglePomodoroButton,
  finishPomodoroButton,
  pomodoroDisplay,
} from "./dom.js";
import { appState } from "./state.js";
import { resetStopwatch, startStopwatch, pauseStopwatch } from "./stopwatch.js";
import {
  addTask,
  applyTaskFilter,
  renderTask,
  updateTaskCount,
  setActiveFilter,
} from "./tasks.js";
import {
  resetTimer,
  startTimer,
  pauseTimer,
  updateTimerPanel,
} from "./timer.js";
import "./time-tools.js";
import { startPomodoro, startFocus, startBreak } from "./pomodoro.js";
// EVENT LISTENERS

taskForm.addEventListener("submit", addTask);

completedFilterButton.addEventListener("click", function () {
  setActiveFilter("completed");
});

allFilterButton.addEventListener("click", function () {
  setActiveFilter("all");
});

pendingFilterButton.addEventListener("click", () => {
  setActiveFilter("pending");
});

startPomodoroButton.addEventListener("click", () => {
  startPomodoro();
  startFocus();
});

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

let isPomodoroPaused = false;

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

stopwatchFilterButton.addEventListener("click", function () {
  timer.style.display = "none";
  stopwatch.style.display = "flex";
  stopwatchFilterButton.classList.add("active-filter");
  timerFilterButton.classList.remove("active-filter");
  updateTimerPanel(false);
});

stopwatchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (appState.stopwatchIntervalId === null) {
    startStopwatch();
    stopwatchPlayIcon.style.display = "none";
    stopwatchPauseIcon.style.display = "flex";
    resetStopwatchButton.style.visibility = "visible";
  } else {
    pauseStopwatch();
    stopwatchPlayIcon.style.display = "flex";
    stopwatchPauseIcon.style.display = "none";
  }
});

resetStopwatchButton.addEventListener("click", resetStopwatch);

timerFilterButton.addEventListener("click", function () {
  timer.style.display = "flex";
  stopwatch.style.display = "none";
  stopwatchFilterButton.classList.remove("active-filter");
  timerFilterButton.classList.add("active-filter");
  updateTimerPanel(true);
});

timerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (appState.timerIntervalId === null) {
    startTimer();
    if (appState.timerIntervalId !== null) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
      timerPlayIcon.style.display = "none";
      timerPauseIcon.style.display = "flex";
      resetTimerButton.style.visibility = "visible";
      timerInputContainer.style.display = "none";
      timerDisplay.style.display = "flex";
    }
  } else {
    pauseTimer();
    timerPlayIcon.style.display = "flex";
    timerPauseIcon.style.display = "none";
  }
});

resetTimerButton.addEventListener("click", resetTimer);

// INITIALIZATION

appState.tasks.forEach(function (task) {
  renderTask(task);
});

applyTaskFilter();
updateTaskCount();
