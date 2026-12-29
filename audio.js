(function () {
  let audioContext = null;
  let activeSources = [];

  async function getAudioContext() {
    if (!audioContext) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) throw new Error("Web Audio is not supported in this browser.");
      audioContext = new Context();
    }
    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }
    return audioContext;
  }

  function track(source) {
    activeSources.push(source);
    source.addEventListener("ended", () => {
      activeSources = activeSources.filter((item) => item !== source);
    });
  }

  function stopActiveSources() {
    activeSources.forEach((source) => {
      try {
        source.stop();
      } catch (_) {
        // The source may already have ended.
      }
    });
    activeSources = [];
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
    track(oscillator);
  }

  function scheduleGuitarPluck(context, frequency, start, duration = 0.9, volume = 0.11) {
    const sampleRate = context.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);
    const buffer = context.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    const delayLength = Math.max(2, Math.round(sampleRate / frequency));
    const seed = [];

    for (let index = 0; index < delayLength; index += 1) {
      seed[index] = (Math.random() * 2 - 1) * 0.8;
    }

    for (let index = 0; index < frameCount; index += 1) {
      if (index < delayLength) {
        data[index] = seed[index];
      } else {
        const previous = data[index - delayLength];
        const earlier = data[index - delayLength - 1] || 0;
        data[index] = (previous + earlier) * 0.498;
      }
    }

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3200, start);
    filter.Q.setValueAtTime(0.7, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.buffer = buffer;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    source.start(start);
    source.stop(start + duration);
    track(source);
  }

  function scheduleGuitarChord(context, frequencies, start, duration = 0.85, direction = "down") {
    const ordered = direction === "up" ? [...frequencies].reverse() : frequencies;
    ordered.forEach((frequency, index) => {
      scheduleGuitarPluck(context, frequency, start + index * 0.025, duration, 0.075);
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
    track(source);
  }

  async function play(exerciseId, button) {
    const context = await getAudioContext();
    stopActiveSources();

    const now = context.currentTime + 0.05;
    const openStrings = [82.41, 110, 146.83, 196, 246.94, 329.63];
    const phrygian = [164.81, 174.61, 196, 220, 233.08, 261.63, 293.66, 329.63];
    const chords = {
      am: [220, 261.63, 329.63, 440],
      g: [196, 246.94, 293.66, 392],
      f: [174.61, 220, 261.63, 349.23],
      e: [164.81, 207.65, 246.94, 329.63]
    };

    if (exerciseId === "warmup") {
      openStrings.forEach((frequency, index) => scheduleGuitarPluck(context, frequency, now + index * 0.22, 1.1, 0.08));
    } else if (exerciseId === "technique") {
      phrygian.forEach((frequency, index) => scheduleGuitarPluck(context, frequency, now + index * 0.14, 0.7, 0.085));
      [...phrygian].reverse().forEach((frequency, index) => scheduleGuitarPluck(context, frequency, now + 1.2 + index * 0.14, 0.7, 0.085));
    } else if (exerciseId === "compas") {
      const accentBeats = new Set([2, 5, 7, 9, 11]);
      for (let beat = 0; beat < 12; beat += 1) {
        const start = now + beat * 0.42;
        if (accentBeats.has(beat)) {
          scheduleTone(context, 98, start, 0.09, 0.11, "sine");
          scheduleNoise(context, start, 0.12, 0.035);
        } else {
          scheduleNoise(context, start, 0.08, 0.018);
        }
      }
    } else if (exerciseId === "chords") {
      ["am", "g", "f", "e"].forEach((name, index) => scheduleGuitarChord(context, chords[name], now + index * 1.15, 0.92));
    } else if (exerciseId === "left-hand") {
      [["am", "g"], ["g", "f"], ["f", "e"]].forEach((pair, index) => {
        scheduleGuitarChord(context, chords[pair[0]], now + index * 2.2, 0.72);
        scheduleGuitarChord(context, chords[pair[1]], now + index * 2.2 + 0.95, 0.72);
      });
    } else if (exerciseId === "rasgueado") {
      [0, 1.15, 2.3, 3.45].forEach((offset) => {
        scheduleNoise(context, now + offset, 0.24, 0.045);
        scheduleGuitarChord(context, chords.e, now + offset + 0.07, 0.72);
        scheduleGuitarChord(context, chords.am, now + offset + 0.48, 0.72, "up");
      });
    } else if (exerciseId === "falseta") {
      [329.63, 293.66, 261.63, 233.08, 261.63, 293.66, 329.63, 293.66].forEach((frequency, index) => {
        scheduleGuitarPluck(context, frequency, now + index * 0.28, 0.72, 0.095);
      });
    } else if (exerciseId === "repertoire") {
      scheduleGuitarChord(context, chords.am, now, 1.1);
      scheduleGuitarChord(context, chords.g, now + 1.15, 1.1);
      scheduleGuitarChord(context, chords.f, now + 2.3, 1.1);
      scheduleGuitarChord(context, chords.e, now + 3.45, 1.1);
    } else if (exerciseId === "listening") {
      [329.63, 329.63, 293.66, 261.63, 293.66, 329.63].forEach((frequency, index) => {
        scheduleGuitarPluck(context, frequency, now + index * 0.44, 0.8, index === 0 || index === 4 ? 0.11 : 0.07);
      });
    } else if (exerciseId === "improvisation") {
      [329.63, 293.66, 261.63].forEach((frequency, index) => scheduleGuitarPluck(context, frequency, now + index * 0.26, 0.7, 0.09));
      [261.63, 293.66, 329.63].forEach((frequency, index) => scheduleGuitarPluck(context, frequency, now + 1.15 + index * 0.26, 0.7, 0.09));
    } else {
      [329.63, 293.66, 261.63].forEach((frequency, index) => scheduleGuitarPluck(context, frequency, now + index * 0.48, 1.4, 0.07));
    }

    button.textContent = "Playing reference…";
    button.disabled = true;
    const durationSeconds = exerciseId === "compas" ? 5.5 : exerciseId === "left-hand" ? 7 : 5;
    window.setTimeout(() => {
      button.textContent = "Play reference sound";
      button.disabled = false;
    }, durationSeconds * 1000);
  }

  window.FlamencoAudio = { play };
})();
