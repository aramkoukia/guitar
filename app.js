const { DAY_FOCUS, EXERCISES, CHORD_PROGRESSIONS, SONGS, VIDEO_REFERENCES, REFERENCE_ART } = window.FlamencoPracticeData;
const $ = (selector) => document.querySelector(selector);

// DOM references are kept together so rendering functions do not query the page repeatedly.
const elements = {
  setupPanel: $("#setupPanel"),
  sessionPanel: $("#sessionPanel"),
  dayLabel: $("#dayLabel"),
  routineSelect: $("#routineSelect"),
  chordProgressionSelect: $("#chordProgressionSelect"),
  chordProgressionPreview: $("#chordProgressionPreview"),
  quickExerciseSelect: $("#quickExerciseSelect"),
  quickMinutes: $("#quickMinutes"),
  startQuickExercise: $("#startQuickExercise"),
  songSelect: $("#songSelect"),
  songMinutes: $("#songMinutes"),
  startSongPractice: $("#startSongPractice"),
  focusLabel: $("#focusLabel"),
  focusName: $("#focusName"),
  focusDescription: $("#focusDescription"),
  customMinutes: $("#customMinutes"),
  startSession: $("#startSession"),
  backButton: $("#backButton"),
  sessionDate: $("#sessionDate"),
  sessionTitle: $("#sessionTitle"),
  sessionSummary: $("#sessionSummary"),
  sessionChordProgression: $("#sessionChordProgression"),
  sessionTypeLabel: $("#sessionTypeLabel"),
  sessionMinutes: $("#sessionMinutes"),
  routineList: $("#routineList"),
  finishSession: $("#finishSession"),
  saveMessage: $("#saveMessage"),
  headerStat: $("#headerStat")
};

let selectedMinutes = 30;
let selectedRoutine = null;
let selectedChordProgression = 0;
let sessionPlan = [];
let currentExercise = 0;
let remainingSeconds = 0;
let exerciseSeconds = 0;
let timerId = null;
let timerRunning = false;

// Focus and date helpers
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

// Setup and selection state
function updateFocusCard() {
  const focus = getSelectedFocus();
  elements.dayLabel.textContent = formatDate(new Date());
  elements.focusLabel.textContent = selectedRoutine === null ? "Today's emphasis" : "Selected routine";
  elements.focusName.textContent = focus.name;
  elements.focusDescription.textContent = focus.description;
  elements.routineSelect.setAttribute("aria-label", `Selected routine: ${focus.name}`);
  elements.headerStat.textContent = "Practice today • " + formatDate(new Date()).split(",")[0];
}

function populateChordProgressions() {
  CHORD_PROGRESSIONS.forEach((progression, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${progression.chords} — ${progression.name}`;
    elements.chordProgressionSelect.append(option);
  });
}

function populatePracticeChoices() {
  EXERCISES.forEach((exercise) => {
    const option = document.createElement("option");
    option.value = exercise.id;
    option.textContent = `${exercise.category}: ${exercise.name}`;
    elements.quickExerciseSelect.append(option);
  });
  SONGS.forEach((song, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = song.title;
    elements.songSelect.append(option);
  });
}

const CHORD_FINGERINGS = {
  Am: ["x", "0", "2", "2", "1", "0"],
  G: ["3", "2", "0", "0", "0", "3"],
  F: ["1", "3", "3", "2", "1", "1"],
  E: ["0", "2", "2", "1", "0", "0"],
  E7: ["0", "2", "0", "1", "0", "0"],
  Dm: ["x", "x", "0", "2", "3", "1"],
  C: ["x", "3", "2", "0", "1", "0"],
  D: ["x", "x", "0", "2", "3", "2"],
  Em: ["0", "2", "2", "0", "0", "0"],
  Bm: ["x", "2", "4", "4", "3", "2"],
  "F#m": ["2", "4", "4", "2", "2", "2"],
  Cm: ["x", "3", "5", "5", "4", "3"],
  Ab: ["4", "6", "6", "5", "4", "4"],
  Eb: ["6", "8", "8", "7", "6", "6"],
  Bb: ["x", "1", "3", "3", "3", "1"],
  Fm: ["1", "3", "3", "1", "1", "1"],
  Db: ["x", "4", "6", "6", "6", "4"],
  "C#m": ["x", "4", "6", "6", "5", "4"],
  A: ["x", "0", "2", "2", "2", "0"],
  B: ["x", "2", "4", "4", "4", "2"]
};

function buildChordDiagram(chords) {
  const names = chords.split("–");
  const width = 84;
  return `<svg viewBox="0 0 ${width * names.length} 118" role="img" aria-label="${names.join(", ")} chord diagrams">
    ${names.map((name, index) => {
      const x = index * width + 8;
      const frets = CHORD_FINGERINGS[name];
      const strings = frets.map((fret, stringIndex) => {
        const sx = x + 12 + stringIndex * 10;
        if (fret === "x") return `<text x="${sx}" y="30" text-anchor="middle" font-size="8">x</text>`;
        if (fret === "0") return `<text x="${sx}" y="30" text-anchor="middle" font-size="8">o</text>`;
        const fy = 42 + (Number(fret) - 1) * 11;
        return `<circle cx="${sx}" cy="${fy}" r="4" fill="#bc4b38"/>`;
      }).join("");
      const grid = Array.from({ length: 5 }, (_, row) =>
        `<path d="M${x + 12} ${42 + row * 11}h50" stroke="#29241f" stroke-width="1"/>`
      ).join("") + Array.from({ length: 6 }, (_, col) =>
        `<path d="M${x + 12 + col * 10} 42v44" stroke="#29241f" stroke-width="1"/>`
      ).join("");
      return `<g><text x="${x + 37}" y="13" text-anchor="middle" font-size="12" font-weight="700">${name}</text>${grid}${strings}<text x="${x + 37}" y="108" text-anchor="middle" font-size="8" fill="#706b64">${name}</text></g>`;
    }).join("")}
  </svg>`;
}

function updateChordProgressionPreview() {
  const progression = CHORD_PROGRESSIONS[selectedChordProgression];
  elements.chordProgressionPreview.replaceChildren();
  const diagrams = document.createElement("div");
  diagrams.className = "chord-diagram-row";
  diagrams.innerHTML = buildChordDiagram(progression.chords);
  const explanation = document.createElement("p");
  explanation.innerHTML = `<strong>${progression.chords} — ${progression.name}</strong><br>${progression.style} ${progression.rhythm}`;
  elements.chordProgressionPreview.append(diagrams, explanation);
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

// Session construction and rendering
function buildSession() {
  const focus = getSelectedFocus();
  sessionPlan = allocateDurations(selectedMinutes).map((exercise) => ({
    ...exercise,
    progression: exercise.id === "chords" ? CHORD_PROGRESSIONS[selectedChordProgression] : null
  }));
  startConfiguredSession(
    sessionPlan,
    focus.name,
    `${focus.name} is the selected emphasis. The session contains ${sessionPlan.length} practice blocks, each with its own timer.`,
    `Chord block: ${CHORD_PROGRESSIONS[selectedChordProgression].chords} — ${CHORD_PROGRESSIONS[selectedChordProgression].name}`,
    "Full practice routine"
  );
}

function startConfiguredSession(plan, title, summary, chordSummary, typeLabel) {
  sessionPlan = plan;
  currentExercise = 0;
  elements.sessionTitle.textContent = title;
  elements.sessionDate.textContent = formatDate(new Date());
  elements.sessionMinutes.textContent = sessionPlan.reduce((total, exercise) => total + exercise.minutes, 0);
  elements.sessionSummary.textContent = summary;
  elements.sessionChordProgression.textContent = chordSummary || "";
  elements.sessionTypeLabel.textContent = typeLabel || "Practice";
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
    const instructions = document.createElement("p");
    title.textContent = exercise.name;
    category.textContent = exercise.category;
    instructions.textContent = exercise.id === "chords"
      ? `${exercise.instructions} Practice ${exercise.progression.chords}, the ${exercise.progression.name}.`
      : exercise.instructions;
    const video = VIDEO_REFERENCES[exercise.id];
    text.append(title, category, instructions);
    if (video) {
      const videoLink = document.createElement("a");
      videoLink.className = "routine-video-link";
      videoLink.href = `https://www.youtube.com/watch?v=${video.id}`;
      videoLink.target = "_blank";
      videoLink.rel = "noopener noreferrer";
      videoLink.textContent = `Reference video: ${video.title}`;
      videoLink.addEventListener("click", (event) => event.stopPropagation());
      text.append(videoLink);
    }

    const duration = document.createElement("div");
    duration.className = "routine-time";
    const durationLabel = document.createElement("time");
    durationLabel.textContent = `${exercise.minutes} min`;
    const timerDisplay = document.createElement("span");
    timerDisplay.className = "routine-timer-display";
    timerDisplay.setAttribute("aria-live", "off");
    timerDisplay.textContent = formatTime(exercise.minutes * 60);
    duration.append(durationLabel, timerDisplay);

    const details = document.createElement("div");
    details.className = "routine-details";
    const reference = REFERENCE_ART[exercise.id];
    const picture = document.createElement("div");
    picture.className = "routine-reference-picture";
    picture.setAttribute("aria-hidden", "true");
    picture.innerHTML = exercise.id === "chords"
      ? buildChordDiagram(exercise.progression.chords)
      : reference.picture;
    const caption = document.createElement("div");
    const captionLabel = document.createElement("strong");
    const captionText = document.createElement("p");
    captionLabel.textContent = "Visual reminder";
    captionText.textContent = reference.caption;
    caption.append(captionLabel, captionText);
    if (exercise.id === "chords") {
      const progressionLabel = document.createElement("strong");
      const progressionText = document.createElement("p");
      progressionLabel.textContent = "Selected progression";
      progressionText.textContent = `${exercise.progression.chords} — ${exercise.progression.name}`;
      caption.append(progressionLabel, progressionText);
    }
    if (video) {
      const videoButton = document.createElement("button");
      videoButton.type = "button";
      videoButton.className = "reference-video-button";
      videoButton.textContent = `Watch reference: ${video.title}`;
      videoButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const existing = details.querySelector("iframe");
        if (existing) {
          existing.remove();
          videoButton.textContent = `Watch reference: ${video.title}`;
          return;
        }
        const frame = document.createElement("iframe");
        frame.src = `https://www.youtube-nocookie.com/embed/${video.id}`;
        frame.title = video.title;
        frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.allowFullscreen = true;
        frame.loading = "lazy";
        details.append(frame);
        videoButton.textContent = "Close reference video";
      });
      caption.append(videoButton);
    }

    if (exercise.song) {
      const songNotes = document.createElement("p");
      songNotes.textContent = `${exercise.song.style} ${exercise.song.rhythm}`;
      const lyrics = document.createElement("pre");
      lyrics.className = "song-lyrics";
      lyrics.textContent = exercise.song.lyrics.join("\n");
      caption.append(songNotes, lyrics);
    }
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

// Timer state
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
    const timerDisplay = item.querySelector(".routine-timer-display");
    timerDisplay.textContent = index === currentExercise
      ? formatTime(remainingSeconds)
      : formatTime(exercise.minutes * 60);
  });
}

function loadExercise(index) {
  stopTimer();
  currentExercise = Math.max(0, Math.min(index, sessionPlan.length - 1));
  const exercise = sessionPlan[currentExercise];
  exerciseSeconds = exercise.minutes * 60;
  remainingSeconds = exerciseSeconds;
  updateRoutineState();
}

function stopTimer() {
  window.clearInterval(timerId);
  timerId = null;
  timerRunning = false;
  updateRoutineState();
}

function tick() {
  remainingSeconds -= 1;
  document.querySelector(`.routine-item[data-index="${currentExercise}"] .routine-timer-display`).textContent =
    formatTime(Math.max(0, remainingSeconds));

  if (remainingSeconds <= 0) {
    stopTimer();
    document.querySelector(`.routine-item[data-index="${currentExercise}"] .routine-timer-display`).textContent = "Done";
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
    updateRoutineState();
  } else {
    timerRunning = true;
    updateRoutineState();
    timerId = window.setInterval(tick, 1000);
  }
}

function goToNextExercise() {
  if (currentExercise < sessionPlan.length - 1) {
    loadExercise(currentExercise + 1);
  } else {
    stopTimer();
    elements.finishSession.focus();
  }
}

function finishSession() {
  stopTimer();
  const existing = JSON.parse(localStorage.getItem("flamencoPractice") || "[]");
  existing.push({
    date: new Date().toISOString(),
    minutes: sessionPlan.reduce((total, exercise) => total + exercise.minutes, 0),
    focus: elements.sessionTitle.textContent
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

elements.chordProgressionSelect.addEventListener("change", (event) => {
  selectedChordProgression = Number(event.target.value);
  updateChordProgressionPreview();
});

elements.startQuickExercise.addEventListener("click", () => {
  const exercise = EXERCISES.find((item) => item.id === elements.quickExerciseSelect.value);
  const minutes = Math.max(1, Math.min(60, Number(elements.quickMinutes.value) || 5));
  const plan = [{
    ...exercise,
    minutes,
    progression: exercise.id === "chords" ? CHORD_PROGRESSIONS[selectedChordProgression] : null
  }];
  startConfiguredSession(
    plan,
    exercise.name,
    `Quick practice: ${exercise.category}. Play for ${minutes} minutes, then stop or repeat with a clearer goal.`,
    exercise.id === "chords" ? `Chord block: ${plan[0].progression.chords} — ${plan[0].progression.name}` : "",
    "Quick practice"
  );
});

elements.startSongPractice.addEventListener("click", () => {
  const song = SONGS[Number(elements.songSelect.value)];
  const minutes = Math.max(1, Math.min(60, Number(elements.songMinutes.value) || 5));
  const plan = [{
    id: "song",
    category: "Song practice",
    name: song.title,
    instructions: `Practice the chord changes and lyrics. ${song.rhythm}`,
    minutes,
    weight: 1,
    song
  }];
  startConfiguredSession(
    plan,
    song.title,
    `${song.style}. Chords: ${song.chords}.`,
    `Song progression: ${song.chords}`,
    "Song practice"
  );
});

elements.startSession.addEventListener("click", buildSession);
elements.backButton.addEventListener("click", () => {
  stopTimer();
  elements.sessionPanel.classList.add("hidden");
  elements.setupPanel.classList.remove("hidden");
  elements.finishSession.disabled = false;
  elements.finishSession.textContent = "Finish session";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
elements.finishSession.addEventListener("click", finishSession);

updateFocusCard();
populateChordProgressions();
populatePracticeChoices();
updateChordProgressionPreview();
