"use strict";

/** 声音：Web Audio 生成式背景音乐与界面音效，无外部音频文件。 */
(function (ChemLab) {
  const AUDIO_STORAGE_KEY = "organic-synthesis-audio-v1";

  const prefs = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || "{}");
      return { music: saved.music !== false, sfx: saved.sfx !== false };
    } catch {
      return { music: true, sfx: true };
    }
  })();

  const CHORDS = [
    [110.00, 164.81, 261.63, 329.63],
    [87.31, 174.61, 220.00, 329.63],
    [130.81, 196.00, 261.63, 392.00],
    [98.00, 146.83, 246.94, 293.66]
  ];
  const MELODY = [440.00, 523.25, 587.33, 659.25, 783.99];

  let ctx = null;
  let master = null;
  let musicBus = null;
  let sfxBus = null;
  let timer = null;
  let nextBar = 0;
  let bar = 0;
  const voices = [];

  function savePrefs() {
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      return;
    }
    ChemLab.events.emit("audio:change", { music: prefs.music, sfx: prefs.sfx });
  }

  function impulse(seconds, decay) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const buffer = ctx.createBuffer(2, length, rate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return buffer;
  }

  function ensure() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    ctx = new AudioCtor();
    master = ctx.createGain();
    master.gain.value = 0.85;
    master.connect(ctx.destination);

    const reverb = ctx.createConvolver();
    reverb.buffer = impulse(2.6, 2.4);
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    reverb.connect(wet);
    wet.connect(master);

    musicBus = ctx.createGain();
    musicBus.gain.value = 0.0001;
    musicBus.connect(master);
    musicBus.connect(reverb);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(master);
    sfxBus.connect(reverb);
    return ctx;
  }

  function track(osc) {
    voices.push(osc);
    osc.addEventListener("ended", () => {
      const index = voices.indexOf(osc);
      if (index >= 0) voices.splice(index, 1);
    });
  }

  function playPad(freqs, start, duration) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(620, start);
    filter.frequency.linearRampToValueAtTime(1500, start + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(700, start + duration);
    filter.Q.value = 1.1;

    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.linearRampToValueAtTime(0.1, start + 3.4);
    envelope.gain.linearRampToValueAtTime(0.0001, start + duration);
    filter.connect(envelope);
    envelope.connect(musicBus);

    freqs.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 0 ? "triangle" : "sine";
      osc.frequency.value = freq;
      osc.detune.value = index % 2 ? 7 : -7;
      osc.connect(filter);
      osc.start(start);
      osc.stop(start + duration + 0.1);
      track(osc);
    });
  }

  function playBell(freq, start) {
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(0.045, start + 0.03);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 3.6);
    osc.connect(envelope);
    envelope.connect(musicBus);
    osc.start(start);
    osc.stop(start + 3.8);
    track(osc);
  }

  function scheduleBar() {
    if (!ctx || !prefs.music) return;
    if (nextBar < ctx.currentTime) nextBar = ctx.currentTime + 0.1;
    playPad(CHORDS[bar % CHORDS.length], nextBar, 9);
    const bellCount = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < bellCount; i++) {
      playBell(MELODY[Math.floor(Math.random() * MELODY.length)], nextBar + 1.6 + Math.random() * 5.6);
    }
    bar += 1;
    nextBar += 8;
  }

  function startMusic() {
    if (!prefs.music || !ensure()) return;
    if (timer) return;
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(0.0001, now);
    musicBus.gain.exponentialRampToValueAtTime(0.46, now + 2.4);
    nextBar = now + 0.15;
    bar = 0;
    scheduleBar();
    timer = window.setInterval(scheduleBar, 7200);
  }

  function stopMusic() {
    if (!ctx) return;
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
    const now = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(now);
    musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
    musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    voices.slice().forEach(osc => {
      try {
        osc.stop(now + 1.3);
      } catch {
        return;
      }
    });
  }

  function tone({ freq, to = null, type = "triangle", gain = 0.05, attack = 0.006, decay = 0.12, delay = 0 }) {
    if (!prefs.sfx || !ensure()) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, start + decay);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(gain, start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + decay);
    osc.connect(envelope);
    envelope.connect(sfxBus);
    osc.start(start);
    osc.stop(start + decay + 0.05);
  }

  function click() {
    tone({ freq: 540, to: 430, gain: 0.035, decay: 0.075 });
  }

  function tick() {
    tone({ freq: 920, to: 1240, type: "sine", gain: 0.045, decay: 0.1 });
  }

  function success() {
    [523.25, 659.25, 783.99].forEach((freq, index) => {
      tone({ freq, type: "sine", gain: 0.05, decay: 0.42, delay: 0.02 + index * 0.075 });
    });
  }

  function error() {
    tone({ freq: 240, to: 170, gain: 0.045, decay: 0.2 });
    tone({ freq: 190, to: 140, gain: 0.04, decay: 0.24, delay: 0.1 });
  }

  function win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
      tone({ freq, type: "sine", gain: 0.05, decay: 0.9, delay: index * 0.12 });
    });
  }

  function toggleMusic() {
    prefs.music = !prefs.music;
    savePrefs();
    if (prefs.music) {
      startMusic();
    } else {
      stopMusic();
    }
    return prefs.music;
  }

  function toggleSfx() {
    prefs.sfx = !prefs.sfx;
    savePrefs();
    if (prefs.sfx) tone({ freq: 700, to: 940, type: "sine", gain: 0.045, decay: 0.14 });
    return prefs.sfx;
  }

  function unlock() {
    if (!ensure()) return;
    if (prefs.music) startMusic();
  }

  function syncButtons() {
    const musicToggle = document.getElementById("music-toggle");
    const sfxToggle = document.getElementById("sfx-toggle");
    if (musicToggle) musicToggle.setAttribute("aria-pressed", String(prefs.music));
    if (sfxToggle) sfxToggle.setAttribute("aria-pressed", String(prefs.sfx));
  }

  function init() {
    document.getElementById("music-toggle").addEventListener("click", () => {
      toggleMusic();
      syncButtons();
    });
    document.getElementById("sfx-toggle").addEventListener("click", () => {
      toggleSfx();
      syncButtons();
    });

    ["pointerdown", "keydown"].forEach(eventType => {
      document.addEventListener(eventType, () => unlock(), { once: true });
    });

    document.addEventListener("click", event => {
      const control = event.target.closest("button, summary");
      if (!control) return;
      if (control.classList.contains("formula-site")) {
        tick();
      } else {
        click();
      }
    }, true);

    syncButtons();
  }

  ChemLab.audio = {
    prefs,
    init,
    syncButtons,
    unlock,
    click,
    tick,
    success,
    error,
    win,
    toggleMusic,
    toggleSfx
  };
})(window.ChemLab);
