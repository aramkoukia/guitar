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
    id: "chords",
    category: "Chord progression",
    name: "Flamenco chord progression",
    instructions: "Cycle slowly through Am–G–F–E, keeping each chord clean and the pulse steady. Use a simple rasgueado or arpeggio, then repeat the cadence without stopping.",
    weight: 2
  },
  {
    id: "left-hand",
    category: "Left hand",
    name: "Left-hand chord changes",
    instructions: "Practice changes between Am, G, F, and E one pair at a time. Lift just before the beat, place fingers together, and minimize motion while keeping every note clear.",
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

const REFERENCE_ART = {
  warmup: {
    caption: "Keep the guitar balanced and both shoulders relaxed. Let the right-hand movement stay close to the strings.",
    picture: `<svg viewBox="0 0 220 70"><path d="M18 35h184" stroke="#bc4b38" stroke-width="2"/><circle cx="48" cy="35" r="13" fill="none" stroke="#29241f" stroke-width="2"/><circle cx="88" cy="35" r="13" fill="none" stroke="#29241f" stroke-width="2"/><circle cx="128" cy="35" r="13" fill="none" stroke="#29241f" stroke-width="2"/><circle cx="168" cy="35" r="13" fill="none" stroke="#29241f" stroke-width="2"/><text x="110" y="62" text-anchor="middle" fill="#706b64" font-size="10">RELAXED • EVEN • QUIET</text></svg>`
  },
  technique: {
    caption: "Alternate i-m consistently. The fingertips or nails should meet the string with a small, controlled motion.",
    picture: `<svg viewBox="0 0 220 70"><path d="M30 18v34M70 18v34M110 18v34M150 18v34M190 18v34" stroke="#706b64" stroke-width="2"/><path d="M30 52c25-28 55-28 80 0s55 28 80 0" fill="none" stroke="#29241f" stroke-width="3"/><text x="110" y="12" text-anchor="middle" fill="#bc4b38" font-size="10">i m i m i m i m</text></svg>`
  },
  compas: {
    caption: "Mark the pulse consistently and let the strong accents create the compás without rushing.",
    picture: `<svg viewBox="0 0 220 70"><g fill="#29241f"><circle cx="28" cy="35" r="8"/><circle cx="72" cy="35" r="5" opacity=".55"/><circle cx="116" cy="35" r="5" opacity=".55"/><circle cx="160" cy="35" r="8"/><circle cx="204" cy="35" r="5" opacity=".55"/></g><text x="28" y="62" text-anchor="middle" fill="#bc4b38" font-size="10">1</text><text x="160" y="62" text-anchor="middle" fill="#bc4b38" font-size="10">accent</text></svg>`
  },
  chords: {
    caption: "Am–G–F–E is a useful Andalusian cadence. Keep the bass line and pulse moving through every change.",
    picture: `<svg viewBox="0 0 320 120" role="img" aria-label="Am, G, F, and E guitar chord diagrams">
      <g transform="translate(8 5)" fill="#29241f" font-size="12" text-anchor="middle">
        <text x="36" y="12" font-weight="700">Am</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><circle cx="30.8" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="41.2" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="51.6" cy="26" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">x</text><text x="20.4" y="98">o</text><text x="30.8" y="98">2</text><text x="41.2" y="98">2</text><text x="51.6" y="98">1</text><text x="62" y="98">o</text></g>
      </g>
      <g transform="translate(86 5)" fill="#29241f" font-size="12" text-anchor="middle">
        <text x="36" y="12" font-weight="700">G</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><circle cx="10" cy="58" r="4" fill="#bc4b38" stroke="none"/><circle cx="20.4" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="62" cy="58" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">3</text><text x="20.4" y="98">2</text><text x="30.8" y="98">o</text><text x="41.2" y="98">o</text><text x="51.6" y="98">o</text><text x="62" y="98">3</text></g>
      </g>
      <g transform="translate(164 5)" fill="#29241f" font-size="12" text-anchor="middle">
        <text x="36" y="12" font-weight="700">F</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><path d="M10 22h52" stroke="#bc4b38" stroke-width="5"/><circle cx="20.4" cy="58" r="4" fill="#bc4b38" stroke="none"/><circle cx="30.8" cy="58" r="4" fill="#bc4b38" stroke="none"/><circle cx="41.2" cy="42" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">1</text><text x="20.4" y="98">3</text><text x="30.8" y="98">3</text><text x="41.2" y="98">2</text><text x="51.6" y="98">1</text><text x="62" y="98">1</text></g>
      </g>
      <g transform="translate(242 5)" fill="#29241f" font-size="12" text-anchor="middle">
        <text x="36" y="12" font-weight="700">E</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><circle cx="20.4" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="30.8" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="41.2" cy="26" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">o</text><text x="20.4" y="98">2</text><text x="30.8" y="98">2</text><text x="41.2" y="98">1</text><text x="51.6" y="98">o</text><text x="62" y="98">o</text></g>
      </g>
    </svg>`
  },
  "left-hand": {
    caption: "Place the fingers close to the fret, use only enough pressure for a clear note, and prepare the next shape.",
    picture: `<svg viewBox="0 0 220 70"><path d="M30 12v46M70 12v46M110 12v46M150 12v46M190 12v46" stroke="#706b64" stroke-width="2"/><g fill="#bc4b38"><circle cx="70" cy="24" r="7"/><circle cx="110" cy="36" r="7"/><circle cx="150" cy="48" r="7"/></g><text x="110" y="68" text-anchor="middle" fill="#706b64" font-size="10">PREPARE • PLACE • RELEASE</text></svg>`
  },
  rasgueado: {
    caption: "Let the fingers travel in sequence. Finish the pattern with a controlled chord, not excess force.",
    picture: `<svg viewBox="0 0 220 70"><path d="M18 48c24-34 48-34 72 0s48 34 72 0 48-34 72 0" fill="none" stroke="#29241f" stroke-width="3"/><g fill="#bc4b38"><circle cx="52" cy="30" r="5"/><circle cx="90" cy="24" r="5"/><circle cx="128" cy="24" r="5"/><circle cx="166" cy="30" r="5"/></g></svg>`
  },
  falseta: {
    caption: "Shape a short phrase with a clear beginning, one strong color change, and a clean ending.",
    picture: `<svg viewBox="0 0 220 70"><path d="M15 45c30-28 55-28 85 0s55 28 105-18" fill="none" stroke="#29241f" stroke-width="3"/><circle cx="15" cy="45" r="6" fill="#bc4b38"/><circle cx="205" cy="27" r="6" fill="#bc4b38"/><text x="110" y="66" text-anchor="middle" fill="#706b64" font-size="10">BEGIN • SHAPE • RESOLVE</text></svg>`
  },
  repertoire: {
    caption: "Play from start to finish, then isolate only the weakest transition and repeat it musically.",
    picture: `<svg viewBox="0 0 220 70"><path d="M20 35h180" stroke="#706b64" stroke-width="2"/><g fill="#bc4b38"><circle cx="20" cy="35" r="7"/><circle cx="90" cy="35" r="7"/><circle cx="160" cy="35" r="7"/><circle cx="200" cy="35" r="7"/></g><text x="110" y="62" text-anchor="middle" fill="#706b64" font-size="10">START • TRANSITION • END</text></svg>`
  },
  listening: {
    caption: "Clap or hum the phrase before playing. Listen for where the accent changes and where silence matters.",
    picture: `<svg viewBox="0 0 220 70"><path d="M18 35h184" stroke="#706b64" stroke-width="2"/><g fill="#29241f"><circle cx="48" cy="35" r="6"/><circle cx="88" cy="35" r="6"/><circle cx="128" cy="35" r="11" fill="#bc4b38"/><circle cx="168" cy="35" r="6"/></g><text x="110" y="62" text-anchor="middle" fill="#706b64" font-size="10">HEAR • CLAP • IMITATE</text></svg>`
  },
  improvisation: {
    caption: "Use short calls and responses. Repeat a useful motif and resolve it clearly in the compás.",
    picture: `<svg viewBox="0 0 220 70"><path d="M20 50c22-42 42-42 64 0s42 42 64 0 42-42 52-22" fill="none" stroke="#29241f" stroke-width="3"/><circle cx="84" cy="8" r="6" fill="#bc4b38"/><circle cx="148" cy="50" r="6" fill="#bc4b38"/></svg>`
  },
  cooldown: {
    caption: "Slow down, listen for an even tone, and write one useful improvement for next time.",
    picture: `<svg viewBox="0 0 220 70"><path d="M30 35h160" stroke="#706b64" stroke-width="2"/><circle cx="110" cy="35" r="24" fill="none" stroke="#bc4b38" stroke-width="3"/><circle cx="110" cy="35" r="5" fill="#29241f"/></svg>`
  }
};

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
let audioContext = null;
let activeAudioSources = [];

const SOUND_PRESETS = {
  warmup: ["open", "open", "open", "open"],
  technique: ["alternation", "alternation", "alternation", "alternation"],
  compas: ["pulse", "pulse", "pulse", "pulse", "pulse", "pulse", "pulse", "pulse"],
  chords: ["chord-am", "chord-g", "chord-f", "chord-e"],
  "left-hand": ["chord-am", "chord-g", "chord-am", "chord-e"],
  rasgueado: ["rasgueado", "rasgueado", "rasgueado", "rasgueado"],
  falseta: ["phrase", "phrase", "phrase", "phrase"],
  repertoire: ["phrase", "chord-am", "phrase", "chord-e"],
  listening: ["accent", "accent", "accent", "accent"],
  improvisation: ["call", "response", "call", "response"],
  cooldown: ["open", "open", "open"]
};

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
      playReferenceSound(exercise.id, audioButton);
    });
    const audioNote = document.createElement("span");
    audioNote.className = "reference-audio-note";
    audioNote.textContent = "Short, locally generated example";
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

function getAudioContext() {
  if (!audioContext) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioContext();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

function scheduleTone(context, frequency, start, duration, volume = 0.08, type = "sine") {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
  activeAudioSources.push(oscillator);
  oscillator.addEventListener("ended", () => {
    activeAudioSources = activeAudioSources.filter((source) => source !== oscillator);
  });
}

function scheduleChord(context, frequencies, start, duration) {
  frequencies.forEach((frequency, index) => {
    scheduleTone(context, frequency, start + index * 0.018, duration, 0.045, "triangle");
  });
}

function scheduleNoise(context, start, duration, volume = 0.03) {
  const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = (Math.random() * 2 - 1) * (1 - index / data.length);
  }
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(gain);
  gain.connect(context.destination);
  source.start(start);
  source.stop(start + duration);
  activeAudioSources.push(source);
  source.addEventListener("ended", () => {
    activeAudioSources = activeAudioSources.filter((item) => item !== source);
  });
}

function playReferenceSound(exerciseId, button) {
  const context = getAudioContext();
  activeAudioSources.forEach((source) => {
    try {
      source.stop();
    } catch (_) {
      // A source may already have ended.
    }
  });
  activeAudioSources = [];

  const now = context.currentTime + 0.05;
  const presets = SOUND_PRESETS[exerciseId] || ["open"];
  const chords = {
    "chord-am": [220, 261.63, 329.63, 440],
    "chord-g": [196, 246.94, 293.66, 392],
    "chord-f": [174.61, 220, 261.63, 349.23],
    "chord-e": [164.81, 207.65, 246.94, 329.63]
  };

  presets.forEach((preset, index) => {
    const start = now + index * 0.55;
    if (preset.startsWith("chord-")) {
      scheduleChord(context, chords[preset], start, 0.42);
    } else if (preset === "rasgueado") {
      scheduleNoise(context, start, 0.28, 0.035);
      scheduleTone(context, 196, start + 0.03, 0.22, 0.035, "triangle");
    } else if (preset === "pulse") {
      scheduleTone(context, 110, start, 0.11, 0.08, "sine");
    } else if (preset === "accent") {
      scheduleTone(context, index % 2 === 0 ? 330 : 220, start, 0.16, index % 2 === 0 ? 0.1 : 0.055, "triangle");
    } else if (preset === "phrase") {
      scheduleTone(context, 329.63, start, 0.18, 0.06, "triangle");
      scheduleTone(context, 392, start + 0.19, 0.22, 0.055, "triangle");
    } else if (preset === "call") {
      scheduleTone(context, 293.66, start, 0.18, 0.06, "triangle");
      scheduleTone(context, 349.23, start + 0.2, 0.18, 0.06, "triangle");
    } else if (preset === "response") {
      scheduleTone(context, 349.23, start, 0.16, 0.055, "triangle");
      scheduleTone(context, 293.66, start + 0.18, 0.22, 0.06, "triangle");
    } else if (preset === "alternation") {
      scheduleTone(context, 329.63, start, 0.14, 0.06, "triangle");
      scheduleTone(context, 392, start + 0.16, 0.14, 0.06, "triangle");
    } else {
      scheduleTone(context, 196, start, 0.34, 0.055, "triangle");
      scheduleTone(context, 246.94, start + 0.08, 0.34, 0.045, "triangle");
    }
  });

  button.textContent = "Playing reference…";
  button.disabled = true;
  window.setTimeout(() => {
    button.textContent = "Play reference sound";
    button.disabled = false;
  }, presets.length * 550 + 500);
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
