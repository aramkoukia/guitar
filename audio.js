(function () {
  const SAMPLE_RATE = 22050;
  const openStrings = [82.41, 110, 146.83, 196, 246.94, 329.63];
  const phrygian = [164.81, 174.61, 196, 220, 233.08, 261.63, 293.66, 329.63];
  const chords = {
    am: [220, 261.63, 329.63, 440],
    g: [196, 246.94, 293.66, 392],
    f: [174.61, 220, 261.63, 349.23],
    e: [164.81, 207.65, 246.94, 329.63]
  };
  const audio = new Audio();
  audio.preload = "auto";
  audio.playsInline = true;
  audio.setAttribute("playsinline", "");
  audio.style.display = "none";
  document.body.append(audio);

  let objectUrl = null;

  function addPluck(samples, frequency, startSeconds, duration, volume) {
    const delayLength = Math.max(2, Math.round(SAMPLE_RATE / frequency));
    const startFrame = Math.floor(startSeconds * SAMPLE_RATE);
    const frameCount = Math.min(Math.floor(duration * SAMPLE_RATE), samples.length - startFrame);
    const seed = Array.from({ length: delayLength }, () => (Math.random() * 2 - 1) * 0.8);
    const buffer = new Float32Array(frameCount);

    for (let index = 0; index < frameCount; index += 1) {
      if (index < delayLength) {
        buffer[index] = seed[index];
      } else {
        buffer[index] = (buffer[index - delayLength] + (buffer[index - delayLength - 1] || 0)) * 0.498;
      }
      const fade = Math.min(1, (frameCount - index) / (SAMPLE_RATE * 0.12));
      samples[startFrame + index] += buffer[index] * volume * fade;
    }
  }

  function addNoise(samples, startSeconds, duration, volume) {
    const startFrame = Math.floor(startSeconds * SAMPLE_RATE);
    const frameCount = Math.min(Math.floor(duration * SAMPLE_RATE), samples.length - startFrame);
    for (let index = 0; index < frameCount; index += 1) {
      const fade = 1 - index / frameCount;
      samples[startFrame + index] += (Math.random() * 2 - 1) * volume * fade;
    }
  }

  function addChord(samples, frequencies, startSeconds, duration = 0.85, direction = "down") {
    const ordered = direction === "up" ? [...frequencies].reverse() : frequencies;
    ordered.forEach((frequency, index) => {
      addPluck(samples, frequency, startSeconds + index * 0.025, duration, 0.075);
    });
  }

  function buildExercise(exerciseId) {
    const durationSeconds = exerciseId === "left-hand" ? 7 : exerciseId === "compas" ? 5.5 : 5;
    const samples = new Float32Array(Math.ceil(SAMPLE_RATE * durationSeconds));

    if (exerciseId === "warmup") {
      openStrings.forEach((frequency, index) => addPluck(samples, frequency, index * 0.22, 1.1, 0.08));
    } else if (exerciseId === "technique") {
      phrygian.forEach((frequency, index) => addPluck(samples, frequency, index * 0.14, 0.7, 0.085));
      [...phrygian].reverse().forEach((frequency, index) => addPluck(samples, frequency, 1.2 + index * 0.14, 0.7, 0.085));
    } else if (exerciseId === "compas") {
      const accents = new Set([2, 5, 7, 9, 11]);
      for (let beat = 0; beat < 12; beat += 1) {
        const start = beat * 0.42;
        if (accents.has(beat)) {
          addTone(samples, 98, start, 0.09, 0.11);
          addNoise(samples, start, 0.12, 0.035);
        } else {
          addNoise(samples, start, 0.08, 0.018);
        }
      }
    } else if (exerciseId === "chords") {
      ["am", "g", "f", "e"].forEach((name, index) => addChord(samples, chords[name], index * 1.15, 0.92));
    } else if (exerciseId === "left-hand") {
      [["am", "g"], ["g", "f"], ["f", "e"]].forEach((pair, index) => {
        addChord(samples, chords[pair[0]], index * 2.2, 0.72);
        addChord(samples, chords[pair[1]], index * 2.2 + 0.95, 0.72);
      });
    } else if (exerciseId === "rasgueado") {
      [0, 1.15, 2.3, 3.45].forEach((offset) => {
        addNoise(samples, offset, 0.24, 0.045);
        addChord(samples, chords.e, offset + 0.07, 0.72);
        addChord(samples, chords.am, offset + 0.48, 0.72, "up");
      });
    } else if (exerciseId === "falseta") {
      [329.63, 293.66, 261.63, 233.08, 261.63, 293.66, 329.63, 293.66].forEach((frequency, index) => {
        addPluck(samples, frequency, index * 0.28, 0.72, 0.095);
      });
    } else if (exerciseId === "repertoire") {
      addChord(samples, chords.am, 0, 1.1);
      addChord(samples, chords.g, 1.15, 1.1);
      addChord(samples, chords.f, 2.3, 1.1);
      addChord(samples, chords.e, 3.45, 1.1);
    } else if (exerciseId === "listening") {
      [329.63, 329.63, 293.66, 261.63, 293.66, 329.63].forEach((frequency, index) => {
        addPluck(samples, frequency, index * 0.44, 0.8, index === 0 || index === 4 ? 0.11 : 0.07);
      });
    } else if (exerciseId === "improvisation") {
      [329.63, 293.66, 261.63].forEach((frequency, index) => addPluck(samples, frequency, index * 0.26, 0.7, 0.09));
      [261.63, 293.66, 329.63].forEach((frequency, index) => addPluck(samples, frequency, 1.15 + index * 0.26, 0.7, 0.09));
    } else {
      [329.63, 293.66, 261.63].forEach((frequency, index) => addPluck(samples, frequency, index * 0.48, 1.4, 0.07));
    }

    return samples;
  }

  function addTone(samples, frequency, startSeconds, duration, volume) {
    const startFrame = Math.floor(startSeconds * SAMPLE_RATE);
    const frameCount = Math.min(Math.floor(duration * SAMPLE_RATE), samples.length - startFrame);
    for (let index = 0; index < frameCount; index += 1) {
      const time = index / SAMPLE_RATE;
      const fade = Math.min(1, (frameCount - index) / (SAMPLE_RATE * 0.02));
      samples[startFrame + index] += Math.sin(2 * Math.PI * frequency * time) * volume * fade;
    }
  }

  function encodeWav(samples) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeText = (offset, text) => {
      for (let index = 0; index < text.length; index += 1) view.setUint8(offset + index, text.charCodeAt(index));
    };
    writeText(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeText(8, "WAVE");
    writeText(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, SAMPLE_RATE, true);
    view.setUint32(28, SAMPLE_RATE * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeText(36, "data");
    view.setUint32(40, samples.length * 2, true);

    for (let index = 0; index < samples.length; index += 1) {
      const value = Math.max(-1, Math.min(1, samples[index]));
      view.setInt16(44 + index * 2, value * (value < 0 ? 32768 : 32767), true);
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  function play(exerciseId, button) {
    audio.pause();
    if (objectUrl) URL.revokeObjectURL(objectUrl);

    const blob = encodeWav(buildExercise(exerciseId));
    objectUrl = URL.createObjectURL(blob);
    audio.src = objectUrl;
    audio.load();
    button.textContent = "Playing reference…";
    button.disabled = true;

    const playPromise = audio.play();
    if (playPromise) {
      playPromise.catch(() => {
        button.textContent = "Tap again to play";
        button.disabled = false;
      });
    }

    audio.onended = () => {
      button.textContent = "Play reference sound";
      button.disabled = false;
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    };
  }

  window.FlamencoAudio = { play };
})();
