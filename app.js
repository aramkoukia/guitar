const DAY_FOCUS = [
  {
    name: "Technique and precision",
    description: "Build clean articulation and relaxed movement before adding speed.",
    emphasis: "Technique"
  },
  {
    name: "Compás and pulse",
    description: "Deepen rhythm first, then carry that pulse through the rest of the session.",
    emphasis: "Compás"
  },
  {
    name: "Rasgueado and projection",
    description: "Practice clear patterns and a strong, controlled right-hand attack.",
    emphasis: "Rasgueado"
  },
  {
    name: "Falseta and phrasing",
    description: "Shape phrases with intention, dynamic contrast, and clean transitions.",
    emphasis: "Falseta"
  },
  {
    name: "Repertoire and memory",
    description: "Turn familiar material into dependable musical memory.",
    emphasis: "Repertoire"
  },
  {
    name: "Listening and expression",
    description: "Develop an ear for accents, silence, and expressive timing.",
    emphasis: "Listening"
  },
  {
    name: "Musical freedom",
    description: "Explore improvisation while keeping one clear rhythmic foundation.",
    emphasis: "Improvisation"
  }
];

const EXERCISES = [
  {
    id: "warmup",
    category: "Warm-up",
    name: "Seated setup and relaxed posture",
    instructions: "Check the chair, guitar angle, shoulders, and both hands. Play slow open-string arpeggios at a whisper, keeping every movement economical.",
    weight: 1
  },
  {
    id: "technique",
    category: "Technique",
    name: "Alternation and articulation",
    instructions: "Use i-m alternation on scales or a simple ascending pattern. Keep the pulse even, the nails consistent, and the left hand relaxed.",
    weight: 2
  },
  {
    id: "compas",
    category: "Compás",
    name: "Internal pulse and accents",
    instructions: "Tap or clap a familiar flamenco compás before playing. Accent the correct beats, count aloud, and stop if the pulse becomes rushed.",
    weight: 2
  },
  {
    id: "rasgueado",
    category: "Rasgueado",
    name: "Controlled right-hand patterns",
    instructions: "Practice a small rasgueado pattern slowly. Let each finger strike in sequence, release excess tension, and finish with a controlled chord.",
    weight: 2
  },
  {
    id: "falseta",
    category: "Falseta",
    name: "Phrase shaping",
    instructions: "Choose one short falseta or pattern. Repeat it in small phrases, then vary dynamics and pauses without losing the compás.",
    weight: 2
  },
  {
    id: "repertoire",
    category: "Repertoire",
    name: "Complete musical form",
    instructions: "Play a chosen piece or section from beginning to end. Mark the weakest transition and repeat it once with full musical intention.",
    weight: 2
  },
  {
    id: "listening",
    category: "Listening",
    name: "Active listening and imitation",
    instructions: "Listen to or recall a recorded flamenco phrase. Hum or clap its rhythm, identify the accents, and imitate one short idea on the guitar.",
    weight: 1
  },
  {
    id: "improvisation",
    category: "Improvisation",
    name: "Rhythmic idea and response",
    instructions: "Use a simple compás and improvise short calls and responses. Leave space, repeat useful motifs, and resolve cleanly on the final beat.",
    weight: 1
  },
  {
    id: "cooldown",
    category: "Cool-down",
    name: "Slow review and reflection",
    instructions: "Play one phrase very slowly, listen for tone and release, then note one useful improvement for the next session.",
    weight: 1
  }
];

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
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `Go to ${exercise.name}, ${exercise.minutes} minutes`);

    const text = document.createElement("div");
    const title = document.createElement("strong");
    const category = document.createElement("span");
    title.textContent = exercise.name;
    category.textContent = exercise.category;
    text.append(title, category);

    const duration = document.createElement("time");
    duration.textContent = `${exercise.minutes} min`;
    item.append(text, duration);
    item.addEventListener("click", () => loadExercise(index));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        loadExercise(index);
      }
    });
    elements.routineList.append(item);
  });
}

function updateRoutineState() {
  document.querySelectorAll(".routine-item").forEach((item, index) => {
    item.classList.toggle("active", index === currentExercise);
    item.classList.toggle("complete", index < currentExercise);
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
  } else {
    timerRunning = true;
    elements.toggleTimer.textContent = "Pause";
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
