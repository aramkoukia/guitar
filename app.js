const { DAY_FOCUS, EXERCISES, REFERENCE_ART } = window.FlamencoPracticeData;
const $ = (selector) => document.querySelector(selector);

const elements = {
  setupPanel: $("#setupPanel"),
  sessionPanel: $("#sessionPanel"),
  dayLabel: $("#dayLabel"),
  routineSelect: $("#routineSelect"),
  focusLabel: $("#focusLabel"),
  focusName: $("#focusName"),
  focusDescription: $("#focusDescription"),
  customMinutes: $("#customMinutes"),
  startSession: $("#startSession"),
  backButton: $("#backButton"),
  sessionDate: $("#sessionDate"),
  sessionTitle: $("#sessionTitle"),
  sessionSummary: $("#sessionSummary"),
  sessionMinutes: $("#sessionMinutes"),
  exerciseNumber: $("#exerciseNumber"),
  exerciseCategory: $("#exerciseCategory"),
  exerciseName: $("#exerciseName"),
  exerciseInstructions: $("#exerciseInstructions"),
  timerDisplay: $("#timerDisplay"),
  timerProgress: $("#timerProgress"),
  toggleTimer: $("#toggleTimer"),
  resetTimer: $("#resetTimer"),
  skipExercise: $("#skipExercise"),
  routineList: $("#routineList"),
  finishSession: $("#finishSession"),
  saveMessage: $("#saveMessage"),
  headerStat: $("#headerStat")
};

let selectedMinutes = 30;
let selectedRoutine = null;
let sessionPlan = [];
let currentExercise = 0;
let remainingSeconds = 0;
let exerciseSeconds = 0;
let timerId = null;
let timerRunning = false;

function getFocus() {
  return DAY_FOCUS[(new Date().getDay() + 6) % 7];
}

function getSelectedFocus() {
  return selectedRoutine === null ? getFocus() : DAY_FOCUS[selectedRoutine];
}

function formatDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(date);
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function updateFocusCard() {
  const focus = getSelectedFocus();
  elements.dayLabel.textContent = formatDate(new Date());
  elements.focusLabel.textContent = selectedRoutine === null ? "Today's emphasis" : "Selected routine";
  elements.focusName.textContent = focus.name;
  elements.focusDescription.textContent = focus.description;
  elements.routineSelect.setAttribute("aria-label", `Selected routine: ${focus.name}`);
  elements.headerStat.textContent = "Practice today • " + formatDate(new Date()).split(",")[0];
}

function selectDuration(minutes) {
  selectedMinutes = minutes;
  elements.customMinutes.value = minutes;
  document.querySelectorAll(".duration-option").forEach((button) => {
    button.classList.toggle("selected", Number(button.dataset.minutes) === minutes);
  });
}

function allocateDurations(totalMinutes) {
  const focus = getSelectedFocus();
  const weights = EXERCISES.map((exercise) => {
    const emphasisBoost = exercise.category === focus.emphasis ? 1.45 : 1;
    return exercise.weight * emphasisBoost;
  });
  const rawMinutes = weights.map((weight) => totalMinutes * weight / weights.reduce((sum, item) => sum + item, 0));
  const minutes = rawMinutes.map((value) => Math.max(1, Math.floor(value)));
  let remainder = totalMinutes - minutes.reduce((sum, value) => sum + value, 0);

  while (remainder > 0) {
    let bestIndex = 0;
    let bestFraction = -1;
    rawMinutes.forEach((raw, index) => {
      const fraction = raw - minutes[index];
      if (fraction > bestFraction) {
        bestFraction = fraction;
        bestIndex = index;
      }
    });
    minutes[bestIndex] += 1;
    remainder -= 1;
  }

  return EXERCISES.map((exercise, index) => ({
    ...exercise,
    minutes: minutes[index]
  }));
}

function buildSession() {
  const focus = getSelectedFocus();
  sessionPlan = allocateDurations(selectedMinutes);
  currentExercise = 0;
  elements.sessionTitle.textContent = focus.name;
  elements.sessionDate.textContent = formatDate(new Date());
  elements.sessionMinutes.textContent = selectedMinutes;
  elements.sessionSummary.textContent = `${focus.name} is the selected emphasis. Every block is included, with extra time where it helps most.`;
  elements.setupPanel.classList.add("hidden");
  elements.sessionPanel.classList.remove("hidden");
  elements.saveMessage.textContent = "";
  renderRoutine();
  loadExercise(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderRoutine() {
  elements.routineList.replaceChildren();
  sessionPlan.forEach((exercise, index) => {
    const item = document.createElement("li");
    item.className = "routine-item";
    item.dataset.index = index;
    item.dataset.position = String(index + 1).padStart(2, "0");

    const timerButton = document.createElement("button");
    timerButton.type = "button";
    timerButton.className = "routine-timer-button";
    timerButton.textContent = "▶";
    timerButton.setAttribute("aria-label", `Start ${exercise.name}`);
    timerButton.addEventListener("click", (event) => {
      event.stopPropagation();
      if (currentExercise === index && timerRunning) {
        toggleTimer();
      } else if (currentExercise === index) {
        toggleTimer();
      } else {
        loadExercise(index);
        toggleTimer();
      }
    });

    const text = document.createElement("div");
    const title = document.createElement("strong");
    const category = document.createElement("span");
    title.textContent = exercise.name;
    category.textContent = exercise.category;
    text.append(title, category);

    const duration = document.createElement("time");
    duration.textContent = `${exercise.minutes} min`;

    const details = document.createElement("div");
    details.className = "routine-details";
    const reference = REFERENCE_ART[exercise.id];
    const picture = document.createElement("div");
    picture.className = "routine-reference-picture";
    picture.setAttribute("aria-hidden", "true");
    picture.innerHTML = reference.picture;
    const caption = document.createElement("div");
    const captionLabel = document.createElement("strong");
    const captionText = document.createElement("p");
    captionLabel.textContent = "Visual reminder";
    captionText.textContent = reference.caption;
    caption.append(captionLabel, captionText);
    const audioButton = document.createElement("button");
    audioButton.type = "button";
    audioButton.className = "reference-audio-button";
    audioButton.textContent = "Play reference sound";
    audioButton.addEventListener("click", (event) => {
      event.stopPropagation();
      window.FlamencoAudio.play(exercise.id, audioButton);
    });
    const audioNote = document.createElement("span");
    audioNote.className = "reference-audio-note";
    audioNote.textContent = "Short, locally generated flamenco-style guitar example";
    caption.append(audioButton, audioNote);
    details.append(picture, caption);

    item.append(timerButton, text, duration, details);
    item.addEventListener("click", () => loadExercise(index));
    elements.routineList.append(item);
  });
}

function updateRoutineState() {
  document.querySelectorAll(".routine-item").forEach((item, index) => {
    item.classList.toggle("active", index === currentExercise);
    item.classList.toggle("complete", index < currentExercise);
    item.classList.toggle("expanded", index === currentExercise);
    const timerButton = item.querySelector(".routine-timer-button");
    const exercise = sessionPlan[index];
    const isCurrentRunning = index === currentExercise && timerRunning;
    timerButton.textContent = isCurrentRunning ? "Ⅱ" : "▶";
    timerButton.setAttribute("aria-label", `${isCurrentRunning ? "Pause" : "Start"} ${exercise.name}`);
  });
}

function loadExercise(index) {
  stopTimer();
  currentExercise = Math.max(0, Math.min(index, sessionPlan.length - 1));
  const exercise = sessionPlan[currentExercise];
  exerciseSeconds = exercise.minutes * 60;
  remainingSeconds = exerciseSeconds;
  elements.exerciseNumber.textContent = `Exercise ${currentExercise + 1} of ${sessionPlan.length}`;
  elements.exerciseCategory.textContent = exercise.category;
  elements.exerciseName.textContent = exercise.name;
  elements.exerciseInstructions.textContent = exercise.instructions;
  elements.timerDisplay.textContent = formatTime(remainingSeconds);
  elements.timerProgress.style.width = "0%";
  elements.toggleTimer.textContent = "Start";
  updateRoutineState();
}

function stopTimer() {
  window.clearInterval(timerId);
  timerId = null;
  timerRunning = false;
  elements.toggleTimer.textContent = "Start";
  updateRoutineState();
}

function tick() {
  remainingSeconds -= 1;
  const elapsed = exerciseSeconds - remainingSeconds;
  elements.timerDisplay.textContent = formatTime(Math.max(0, remainingSeconds));
  elements.timerProgress.style.width = `${Math.min(100, elapsed / exerciseSeconds * 100)}%`;

  if (remainingSeconds <= 0) {
    stopTimer();
    elements.timerDisplay.textContent = "Done";
    elements.timerProgress.style.width = "100%";
    elements.toggleTimer.textContent = "Next";
  }
}

function toggleTimer() {
  if (remainingSeconds <= 0) {
    goToNextExercise();
    return;
  }
  if (timerRunning) {
    window.clearInterval(timerId);
    timerId = null;
    timerRunning = false;
    elements.toggleTimer.textContent = "Resume";
    updateRoutineState();
  } else {
    timerRunning = true;
    elements.toggleTimer.textContent = "Pause";
    updateRoutineState();
    timerId = window.setInterval(tick, 1000);
  }
}

function goToNextExercise() {
  if (currentExercise < sessionPlan.length - 1) {
    loadExercise(currentExercise + 1);
  } else {
    stopTimer();
    elements.toggleTimer.disabled = true;
    elements.finishSession.focus();
  }
}

function resetTimer() {
  stopTimer();
  remainingSeconds = exerciseSeconds;
  elements.timerDisplay.textContent = formatTime(remainingSeconds);
  elements.timerProgress.style.width = "0%";
}

function finishSession() {
  stopTimer();
  const existing = JSON.parse(localStorage.getItem("flamencoPractice") || "[]");
  existing.push({
    date: new Date().toISOString(),
    minutes: selectedMinutes,
    focus: getSelectedFocus().name
  });
  localStorage.setItem("flamencoPractice", JSON.stringify(existing.slice(-100)));
  elements.saveMessage.textContent = `Saved locally: ${existing.length} session${existing.length === 1 ? "" : "s"} logged.`;
  elements.finishSession.disabled = true;
  elements.finishSession.textContent = "Session logged";
}

document.querySelectorAll(".duration-option").forEach((button) => {
  button.addEventListener("click", () => selectDuration(Number(button.dataset.minutes)));
});

elements.customMinutes.addEventListener("input", (event) => {
  const minutes = Number(event.target.value);
  if (minutes >= 15 && minutes <= 120) {
    selectDuration(minutes);
  }
});

elements.customMinutes.addEventListener("change", (event) => {
  const minutes = Math.max(15, Math.min(120, Number(event.target.value) || 30));
  selectDuration(minutes);
});

elements.routineSelect.addEventListener("change", (event) => {
  selectedRoutine = event.target.value === "suggested" ? null : Number(event.target.value);
  updateFocusCard();
});

elements.startSession.addEventListener("click", buildSession);
elements.backButton.addEventListener("click", () => {
  stopTimer();
  elements.sessionPanel.classList.add("hidden");
  elements.setupPanel.classList.remove("hidden");
  elements.toggleTimer.disabled = false;
  elements.finishSession.disabled = false;
  elements.finishSession.textContent = "Finish session";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
elements.toggleTimer.addEventListener("click", toggleTimer);
elements.resetTimer.addEventListener("click", resetTimer);
elements.skipExercise.addEventListener("click", goToNextExercise);
elements.finishSession.addEventListener("click", finishSession);

updateFocusCard();
