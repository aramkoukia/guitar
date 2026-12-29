(function () {
  const DAY_FOCUS = [
    { name: "Technique and precision", description: "Build clean articulation and relaxed movement before adding speed.", emphasis: "Technique" },
    { name: "Compás and pulse", description: "Deepen rhythm first, then carry that pulse through the rest of the session.", emphasis: "Compás" },
    { name: "Rasgueado and projection", description: "Practice clear patterns and a strong, controlled right-hand attack.", emphasis: "Rasgueado" },
    { name: "Falseta and phrasing", description: "Shape phrases with intention, dynamic contrast, and clean transitions.", emphasis: "Falseta" },
    { name: "Repertoire and memory", description: "Turn familiar material into dependable musical memory.", emphasis: "Repertoire" },
    { name: "Listening and expression", description: "Develop an ear for accents, silence, and expressive timing.", emphasis: "Listening" },
    { name: "Musical freedom", description: "Explore improvisation while keeping one clear rhythmic foundation.", emphasis: "Improvisation" }
  ];

  const EXERCISES = [
    { id: "warmup", category: "Warm-up", name: "Seated setup and relaxed posture", instructions: "Check the chair, guitar angle, shoulders, and both hands. Play slow open-string arpeggios at a whisper, keeping every movement economical.", weight: 1 },
    { id: "technique", category: "Technique", name: "Alternation and articulation", instructions: "Use i-m alternation on scales or a simple ascending pattern. Keep the pulse even, the nails consistent, and the left hand relaxed.", weight: 2 },
    { id: "compas", category: "Compás", name: "Internal pulse and accents", instructions: "Tap or clap a familiar flamenco compás before playing. Accent the correct beats, count aloud, and stop if the pulse becomes rushed.", weight: 2 },
    { id: "chords", category: "Chord progression", name: "Flamenco chord progression", instructions: "Cycle slowly through Am–G–F–E, keeping each chord clean and the pulse steady. Use a simple rasgueado or arpeggio, then repeat the cadence without stopping.", weight: 2 },
    { id: "left-hand", category: "Left hand", name: "Left-hand chord changes", instructions: "Practice changes between Am, G, F, and E one pair at a time. Lift just before the beat, place fingers together, and minimize motion while keeping every note clear.", weight: 2 },
    { id: "rasgueado", category: "Rasgueado", name: "Controlled right-hand patterns", instructions: "Practice a small rasgueado pattern slowly. Let each finger strike in sequence, release excess tension, and finish with a controlled chord.", weight: 2 },
    { id: "falseta", category: "Falseta", name: "Phrase shaping", instructions: "Choose one short falseta or pattern. Repeat it in small phrases, then vary dynamics and pauses without losing the compás.", weight: 2 },
    { id: "melody", category: "Melody", name: "Melodic phrasing and scale shapes", instructions: "Choose one short scale or melodic fragment. Play it slowly, sing or hum the phrase, and repeat it with clean shifts and a clear beginning and ending.", weight: 1 },
    { id: "repertoire", category: "Repertoire", name: "Complete musical form", instructions: "Play a chosen piece or section from beginning to end. Mark the weakest transition and repeat it once with full musical intention.", weight: 2 },
    { id: "listening", category: "Listening", name: "Active listening and imitation", instructions: "Listen to or recall a recorded flamenco phrase. Hum or clap its rhythm, identify the accents, and imitate one short idea on the guitar.", weight: 1 },
    { id: "improvisation", category: "Improvisation", name: "Rhythmic idea and response", instructions: "Use a simple compás and improvise short calls and responses. Leave space, repeat useful motifs, and resolve cleanly on the final beat.", weight: 1 },
    { id: "cooldown", category: "Cool-down", name: "Slow review and reflection", instructions: "Play one phrase very slowly, listen for tone and release, then note one useful improvement for the next session.", weight: 1 }
  ];

  const CHORD_PROGRESSIONS = [
    { name: "Andalusian cadence", chords: "Am–G–F–E", style: "Spanish/Andalusian cadence used in flamenco, pop, and other modal music.", rhythm: "Works with a steady 4/4 pulse or a free intro; add flamenco feel through accents and rasgueado." },
    { name: "Minor loop", chords: "Am–F–C–G", style: "A modern minor-loop that can feel pop, rock, ballad, or modal Spanish.", rhythm: "Common in an even 4/4 pulse; arpeggiate or strum with a gentle backbeat." },
    { name: "Major-to-minor cadence", chords: "Am–G–F–G", style: "A compact modal progression used in Spanish-influenced songs and acoustic folk.", rhythm: "Try a steady 4/4 or 3/4 feel, keeping the G as a brief turning point." },
    { name: "Open minor cadence", chords: "Em–G–D–C", style: "An open, emotional loop common in rock, pop, folk, and acoustic ballads.", rhythm: "Usually even 4/4; use space and dynamics instead of speed." },
    { name: "Flamenco turnaround", chords: "Am–F–G–E", style: "A recognizable flamenco/Spanish turnaround, though it also appears in pop and rock.", rhythm: "Can sit over a free or steady pulse; use the E to create a strong return." },
    { name: "Classic pop loop", chords: "Am–Dm–G–C", style: "A widely used pop, folk, and acoustic ballad progression.", rhythm: "Usually 4/4 with a regular backbeat or a calm arpeggio." },
    { name: "Descending-four loop", chords: "Dm–G–C–F", style: "A common descending four-chord loop heard in pop, jazz-influenced songs, and folk.", rhythm: "Keep a clear 4/4 pulse; let the bass motion carry the phrase." },
    { name: "Minor pendulum", chords: "Am–E–Am–E", style: "A simple minor tonality used for a repeated riff, traditional-style song, or dramatic refrain.", rhythm: "Works with a steady pulse or a repeated 12-beat accent pattern." },
    { name: "Andalusian with dominant", chords: "Am–G–F–E7", style: "The classic Andalusian cadence with a stronger dominant pull into Am.", rhythm: "Use a free intro or a steady 4/4; the E7 makes the return feel more decisive." },
    { name: "Minor turnaround", chords: "Dm–Am–E–Am", style: "A minor turnaround found in Spanish, folk, and traditional-style music.", rhythm: "A slow 4/4 or free pulse works; emphasize the move through E back to Am." },
    { name: "Four-chord rotation", chords: "Am–C–G–F", style: "A broadly used pop and acoustic progression with a bright, open feel.", rhythm: "Usually 4/4; strum evenly or use an arpeggio." },
    { name: "Open major loop", chords: "Em–C–G–D", style: "A common major/minor acoustic loop used in pop, folk, and rock.", rhythm: "Usually 4/4 with a strong downbeat and clear bass movement." },
    { name: "Minor barre loop", chords: "Bm–G–D–A", style: "A common minor-key rock, pop, and acoustic progression that introduces barre chords.", rhythm: "Usually 4/4; keep the barre light and let the bass notes move clearly." },
    { name: "Sharp-minor barre loop", chords: "F#m–D–A–E", style: "A widely used minor-key progression in rock, pop, and acoustic music.", rhythm: "Usually 4/4; practice the F#m barre slowly before adding a full strum." },
    { name: "Minor barre turnaround", chords: "Cm–Ab–Eb–Bb", style: "A darker minor turnaround often used in rock, pop, soul, and Spanish-influenced material.", rhythm: "Try an even 4/4 pulse; keep each chord change relaxed and intentional." },
    { name: "Flat-major barre cadence", chords: "Fm–Db–Ab–Eb", style: "A lower, dramatic minor cadence used in rock, pop, and ballads.", rhythm: "Works in slow 4/4 or 6/8; give the first chord time to settle." },
    { name: "C-sharp minor rotation", chords: "C#m–A–E–B", style: "A common minor-key rock and pop rotation that uses barre shapes.", rhythm: "Usually 4/4; use a controlled downstroke pattern before adding syncopation." }
  ];

  const SONGS = [
    {
      title: "Morning in the Courtyard",
      style: "Gentle Spanish-influenced practice song",
      rhythm: "Steady 4/4; keep the pulse even and leave space between phrases.",
      chords: "Am–G–F–E",
      lyrics: [
        "[Am]Morning light is on the wall",
        "[G]Footsteps passing in the hall",
        "[F]One clear note and one soft phrase",
        "[E]Carry quietly through the day",
        "[Am]Hands are calm and strings are clear",
        "[G]Every small change brings us near",
        "[F]Sing the line, then let it breathe",
        "[E]Find the answer underneath"
      ]
    },
    {
      title: "The Red Moon",
      style: "Slow minor-key practice song",
      rhythm: "Slow 4/4 or a free pulse; emphasize the return to Am.",
      chords: "Am–G–F–E7",
      lyrics: [
        "[Am]Red moon rising over stone",
        "[G]One old rhythm, all my own",
        "[F]Finger to string, the evening hums",
        "[E7]Hold the answer, then it comes",
        "[Am]Soft hands move and shadows sway",
        "[G]Notes become a road today",
        "[F]No need to hurry, no need to prove",
        "[E7]Let the smallest phrase move"
      ]
    },
    {
      title: "Little Compás",
      style: "Simple flamenco-style practice song",
      rhythm: "Practice over a steady 12-beat feel; count the accents before playing.",
      chords: "Am–F–G–E",
      lyrics: [
        "[Am]Count the beat and count again",
        "[F]Make a space for every change",
        "[G]Let the accents find the line",
        "[E]Keep the ending clear and fine",
        "[Am]Small steps moving through the night",
        "[F]One good phrase, one clean light",
        "[G]Rest a while, then start once more",
        "[E]Leave a silence by the door"
      ]
    }
  ];

  const VIDEO_REFERENCES = {
    warmup: { id: "64rs1a6ONbU", title: "Right-way flamenco guitar warm-up" },
    technique: { id: "oAGo_9lOInQ", title: "Picado exercise and speed drill" },
    compas: { id: "ae6IZEKY59A", title: "Soleá 12-beat compás" },
    chords: { id: "SxiOUubY9Yo", title: "Spanish chord progressions" },
    "left-hand": { id: "s34ZfzrMxp0", title: "Left-hand finger independence" },
    rasgueado: { id: "gFuQxgOckzg", title: "Rasgueado tutorial" },
    falseta: { id: "j-B3y7kRzcA", title: "Bulería falseta lesson" },
    melody: { id: "NXVmUIFmuPo", title: "Easy flamenco guitar melody" },
    repertoire: { id: "rFAawAu1_J0", title: "Step-by-step flamenco guitar tutorial" },
    listening: { id: "1xI1GMBk10M", title: "Andalusian cadence example" },
    improvisation: { id: "dHDvhuIB7AI", title: "Spanish guitar improvisation lesson" },
    cooldown: { id: "64rs1a6ONbU", title: "Flamenco guitar warm-up and control" }
  };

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
        <g transform="translate(8 5)" fill="#29241f" font-size="12" text-anchor="middle"><text x="36" y="12" font-weight="700">Am</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><circle cx="30.8" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="41.2" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="51.6" cy="26" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">x</text><text x="20.4" y="98">o</text><text x="30.8" y="98">2</text><text x="41.2" y="98">2</text><text x="51.6" y="98">1</text><text x="62" y="98">o</text></g></g>
        <g transform="translate(86 5)" fill="#29241f" font-size="12" text-anchor="middle"><text x="36" y="12" font-weight="700">G</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><circle cx="10" cy="58" r="4" fill="#bc4b38" stroke="none"/><circle cx="20.4" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="62" cy="58" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">3</text><text x="20.4" y="98">2</text><text x="30.8" y="98">o</text><text x="41.2" y="98">o</text><text x="51.6" y="98">o</text><text x="62" y="98">3</text></g></g>
        <g transform="translate(164 5)" fill="#29241f" font-size="12" text-anchor="middle"><text x="36" y="12" font-weight="700">F</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><path d="M10 22h52" stroke="#bc4b38" stroke-width="5"/><circle cx="20.4" cy="58" r="4" fill="#bc4b38" stroke="none"/><circle cx="30.8" cy="58" r="4" fill="#bc4b38" stroke="none"/><circle cx="41.2" cy="42" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">1</text><text x="20.4" y="98">3</text><text x="30.8" y="98">3</text><text x="41.2" y="98">2</text><text x="51.6" y="98">1</text><text x="62" y="98">1</text></g></g>
        <g transform="translate(242 5)" fill="#29241f" font-size="12" text-anchor="middle"><text x="36" y="12" font-weight="700">E</text><g stroke="#29241f" fill="none"><path d="M10 18h52M10 34h52M10 50h52M10 66h52M10 82h52M10 18v64M20.4 18v64M30.8 18v64M41.2 18v64M51.6 18v64M62 18v64"/><circle cx="20.4" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="30.8" cy="42" r="4" fill="#bc4b38" stroke="none"/><circle cx="41.2" cy="26" r="4" fill="#bc4b38" stroke="none"/></g><g fill="#29241f" font-size="9"><text x="10" y="98">o</text><text x="20.4" y="98">2</text><text x="30.8" y="98">2</text><text x="41.2" y="98">1</text><text x="51.6" y="98">o</text><text x="62" y="98">o</text></g></g>
      </svg>`
    },
    "left-hand": { caption: "Place the fingers close to the fret, use only enough pressure for a clear note, and prepare the next shape.", picture: `<svg viewBox="0 0 220 70"><path d="M30 12v46M70 12v46M110 12v46M150 12v46M190 12v46" stroke="#706b64" stroke-width="2"/><g fill="#bc4b38"><circle cx="70" cy="24" r="7"/><circle cx="110" cy="36" r="7"/><circle cx="150" cy="48" r="7"/></g><text x="110" y="68" text-anchor="middle" fill="#706b64" font-size="10">PREPARE • PLACE • RELEASE</text></svg>` },
    rasgueado: { caption: "Let the fingers travel in sequence. Finish the pattern with a controlled chord, not excess force.", picture: `<svg viewBox="0 0 220 70"><path d="M18 48c24-34 48-34 72 0s48 34 72 0 48-34 72 0" fill="none" stroke="#29241f" stroke-width="3"/><g fill="#bc4b38"><circle cx="52" cy="30" r="5"/><circle cx="90" cy="24" r="5"/><circle cx="128" cy="24" r="5"/><circle cx="166" cy="30" r="5"/></g></svg>` },
    falseta: { caption: "Shape a short phrase with a clear beginning, one strong color change, and a clean ending.", picture: `<svg viewBox="0 0 220 70"><path d="M15 45c30-28 55-28 85 0s55 28 105-18" fill="none" stroke="#29241f" stroke-width="3"/><circle cx="15" cy="45" r="6" fill="#bc4b38"/><circle cx="205" cy="27" r="6" fill="#bc4b38"/><text x="110" y="66" text-anchor="middle" fill="#706b64" font-size="10">BEGIN • SHAPE • RESOLVE</text></svg>` },
    repertoire: { caption: "Play from start to finish, then isolate only the weakest transition and repeat it musically.", picture: `<svg viewBox="0 0 220 70"><path d="M20 35h180" stroke="#706b64" stroke-width="2"/><g fill="#bc4b38"><circle cx="20" cy="35" r="7"/><circle cx="90" cy="35" r="7"/><circle cx="160" cy="35" r="7"/><circle cx="200" cy="35" r="7"/></g><text x="110" y="62" text-anchor="middle" fill="#706b64" font-size="10">START • TRANSITION • END</text></svg>` },
    melody: { caption: "Hum or sing the line first, then play the same contour with clean shifts and an intentional ending.", picture: `<svg viewBox="0 0 220 70"><path d="M20 48c25-40 45-40 70 0s45 40 70 0 45-40 40-34" fill="none" stroke="#29241f" stroke-width="3"/><g fill="#bc4b38"><circle cx="55" cy="20" r="6"/><circle cx="125" cy="48" r="6"/><circle cx="180" cy="14" r="6"/></g><text x="110" y="66" text-anchor="middle" fill="#706b64" font-size="10">SING • PLACE • RESOLVE</text></svg>` },
    listening: { caption: "Clap or hum the phrase before playing. Listen for where the accent changes and where silence matters.", picture: `<svg viewBox="0 0 220 70"><path d="M18 35h184" stroke="#706b64" stroke-width="2"/><g fill="#29241f"><circle cx="48" cy="35" r="6"/><circle cx="88" cy="35" r="6"/><circle cx="128" cy="35" r="11" fill="#bc4b38"/><circle cx="168" cy="35" r="6"/></g><text x="110" y="62" text-anchor="middle" fill="#706b64" font-size="10">HEAR • CLAP • IMITATE</text></svg>` },
    improvisation: { caption: "Use short calls and responses. Repeat a useful motif and resolve it clearly in the compás.", picture: `<svg viewBox="0 0 220 70"><path d="M20 50c22-42 42-42 64 0s42 42 64 0 42-42 52-22" fill="none" stroke="#29241f" stroke-width="3"/><circle cx="84" cy="8" r="6" fill="#bc4b38"/><circle cx="148" cy="50" r="6" fill="#bc4b38"/></svg>` },
    song: { caption: "Sing or hum the line, then play the chord changes with the same pulse and phrase shape.", picture: `<svg viewBox="0 0 220 70"><path d="M24 46V24h20v22M44 24l48-10v32l-48 10M92 24h88" fill="none" stroke="#29241f" stroke-width="3"/><circle cx="18" cy="46" r="7" fill="#bc4b38"/><circle cx="86" cy="46" r="7" fill="#bc4b38"/></svg>` },
    cooldown: { caption: "Slow down, listen for an even tone, and write one useful improvement for next time.", picture: `<svg viewBox="0 0 220 70"><path d="M30 35h160" stroke="#706b64" stroke-width="2"/><circle cx="110" cy="35" r="24" fill="none" stroke="#bc4b38" stroke-width="3"/><circle cx="110" cy="35" r="5" fill="#29241f"/></svg>` }
  };

  window.FlamencoPracticeData = { DAY_FOCUS, EXERCISES, CHORD_PROGRESSIONS, SONGS, VIDEO_REFERENCES, REFERENCE_ART };
})();
