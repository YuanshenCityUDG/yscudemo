/**
 * 背景音乐：用 Web Audio 实时合成的动感学习向 BGM（不依赖外部音频文件）
 * 打开页面即尝试播放；若被浏览器自动播放策略拦截，首次点击/按键后自动开始。
 * 右下角提供「音乐 开/关」按钮，偏好写入 localStorage。
 */

const STORAGE_KEY = 'yscu.bgm.enabled';
const BPM = 124;
const STEP_DUR = 60 / BPM / 4; // 十六分音符时长
const BARS = 16;
const TOTAL_STEPS = BARS * 16;
const MASTER_LEVEL = 0.55;
const LOOKAHEAD = 0.12;
const TICK_MS = 25;

const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// 每小节一个和弦，四小节循环：C – G – Am – F
const CHORDS = [
  { bass: 36, tones: [60, 64, 67, 72] }, // C
  { bass: 43, tones: [59, 62, 67, 71] }, // G
  { bass: 45, tones: [60, 64, 69, 72] }, // Am
  { bass: 41, tones: [60, 65, 69, 72] }, // F
];

// 低音走向：0 = 根音，7 = 五度，12 = 高八度，null = 休止
const BASS_PATTERN = [0, null, 0, 0, null, 0, 12, null, 0, null, 0, 0, null, 7, 12, null];

// 分解和弦：0–3 取和弦音，4 取根音高八度
const ARP_PATTERN = [0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1];

// 主旋律：每小节若干 [起始十六分位置, MIDI 音高, 持续十六分数]
const PHRASE_A = [
  [[0, 76, 2], [2, 79, 2], [4, 81, 2], [6, 79, 4], [10, 76, 2], [12, 74, 2], [14, 72, 2]],
  [[0, 74, 2], [2, 79, 4], [6, 71, 2], [8, 74, 2], [10, 76, 2], [12, 74, 4]],
  [[0, 72, 2], [2, 76, 2], [4, 81, 4], [8, 79, 2], [10, 76, 2], [12, 74, 2], [14, 76, 2]],
  [[0, 77, 4], [4, 81, 2], [6, 79, 2], [8, 77, 2], [10, 74, 2], [12, 72, 4]],
];

const PHRASE_B = [
  [[0, 79, 2], [2, 76, 2], [4, 72, 2], [6, 76, 2], [8, 79, 2], [10, 81, 2], [12, 79, 4]],
  [[0, 74, 2], [2, 79, 2], [4, 83, 4], [8, 81, 2], [10, 79, 2], [12, 74, 4]],
  [[0, 81, 2], [2, 79, 2], [4, 76, 4], [8, 72, 2], [10, 76, 2], [12, 79, 2], [14, 81, 2]],
  [[0, 81, 2], [2, 79, 2], [4, 77, 2], [6, 74, 2], [8, 72, 2], [10, 74, 2], [12, 77, 4]],
];

let ctx = null;
let master = null;
let delaySend = null;
let noiseBuffer = null;
let button = null;
let hint = null;
let enabled = readPref();
let step = 0;
let nextStepTime = 0;
let timerId = null;
let hasStarted = false;
let initialized = false;

function readPref() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

function writePref(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off');
  } catch {
    /* 忽略存储失败 */
  }
}

function ensureContext() {
  if (ctx) return ctx;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  ctx = new AudioCtx();

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -16;
  compressor.knee.value = 18;
  compressor.ratio.value = 4;
  compressor.attack.value = 0.004;
  compressor.release.value = 0.18;

  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(compressor);
  compressor.connect(ctx.destination);

  // 延迟回声总线（附点八分），给拨弦和主旋律增加空间感
  const delay = ctx.createDelay(1);
  delay.delayTime.value = STEP_DUR * 3;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.26;
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 2600;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  delay.connect(tone);
  tone.connect(feedback);
  feedback.connect(delay);
  tone.connect(wet);
  wet.connect(master);

  delaySend = ctx.createGain();
  delaySend.gain.value = 1;
  delaySend.connect(delay);

  noiseBuffer = createNoiseBuffer();
  return ctx;
}

function createNoiseBuffer() {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/* ---------- 乐器 ---------- */

function kick(t, vel = 1) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, t);
  osc.frequency.exponentialRampToValueAtTime(46, t + 0.12);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.95 * vel, t + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + 0.32);
}

function snare(t, vel = 1) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 1900;
  band.Q.value = 0.9;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.42 * vel, t + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  src.connect(band);
  band.connect(gain);
  gain.connect(master);
  src.start(t);
  src.stop(t + 0.2);

  const body = ctx.createOscillator();
  body.type = 'triangle';
  body.frequency.setValueAtTime(190, t);
  body.frequency.exponentialRampToValueAtTime(120, t + 0.08);
  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, t);
  bodyGain.gain.exponentialRampToValueAtTime(0.3 * vel, t + 0.003);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  body.connect(bodyGain);
  bodyGain.connect(master);
  body.start(t);
  body.stop(t + 0.13);
}

function hat(t, vel = 1, open = false) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 7800;
  const gain = ctx.createGain();
  const dur = open ? 0.22 : 0.045;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.16 * vel, t + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(hp);
  hp.connect(gain);
  gain.connect(master);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.02);
}

function bass(t, midi, len, vel = 1) {
  const osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.value = midiToFreq(midi);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.Q.value = 6;
  lp.frequency.setValueAtTime(900, t);
  lp.frequency.exponentialRampToValueAtTime(320, t + 0.12);
  const gain = ctx.createGain();
  const peak = 0.3 * vel;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak, t + 0.008);
  gain.gain.setTargetAtTime(peak * 0.7, t + 0.02, 0.08);
  gain.gain.setTargetAtTime(0.0001, t + len, 0.035);
  osc.connect(lp);
  lp.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + len + 0.2);
}

function pluck(t, midi, vel = 1) {
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.value = midiToFreq(midi);
  const sq = ctx.createOscillator();
  sq.type = 'square';
  sq.frequency.value = midiToFreq(midi);
  const sqGain = ctx.createGain();
  sqGain.gain.value = 0.18;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(3800, t);
  lp.frequency.exponentialRampToValueAtTime(900, t + 0.14);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.19 * vel, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  osc.connect(lp);
  sq.connect(sqGain);
  sqGain.connect(lp);
  lp.connect(gain);
  gain.connect(master);
  gain.connect(delaySend);
  osc.start(t);
  sq.start(t);
  osc.stop(t + 0.22);
  sq.stop(t + 0.22);
}

function lead(t, midi, len, vel = 1) {
  const freq = midiToFreq(midi);
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  const saw = ctx.createOscillator();
  saw.type = 'sawtooth';
  saw.frequency.value = freq * 1.003;
  const sawGain = ctx.createGain();
  sawGain.gain.value = 0.22;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3600;
  const gain = ctx.createGain();
  const peak = 0.24 * vel;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak, t + 0.012);
  gain.gain.setTargetAtTime(peak * 0.72, t + 0.03, 0.12);
  gain.gain.setTargetAtTime(0.0001, t + len, 0.05);
  osc.connect(lp);
  saw.connect(sawGain);
  sawGain.connect(lp);
  lp.connect(gain);
  gain.connect(master);
  gain.connect(delaySend);
  osc.start(t);
  saw.start(t);
  osc.stop(t + len + 0.25);
  saw.stop(t + len + 0.25);
}

function pad(t, midis, len) {
  midis.forEach((midi) => {
    [-6, 6].forEach((detune) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = midiToFreq(midi);
      osc.detune.value = detune;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1100;
      const gain = ctx.createGain();
      const peak = 0.045;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.25);
      gain.gain.setValueAtTime(peak, t + len - 0.05);
      gain.gain.linearRampToValueAtTime(0.0001, t + len + 0.25);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + len + 0.3);
    });
  });
}

function crash(t, vel = 1) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 5200;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.14 * vel, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
  src.connect(hp);
  hp.connect(gain);
  gain.connect(master);
  src.start(t);
  src.stop(t + 1);
}

function riser(t, dur) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = 2;
  band.frequency.setValueAtTime(500, t);
  band.frequency.exponentialRampToValueAtTime(5000, t + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.09, t + dur * 0.85);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(band);
  band.connect(gain);
  gain.connect(master);
  src.start(t);
  src.stop(t + dur + 0.02);
}

/* ---------- 编曲与调度 ---------- */

function melodyForBar(bar) {
  if (bar >= 4 && bar < 8) return { notes: PHRASE_A[bar - 4], vel: 0.92 };
  if (bar >= 8 && bar < 12) return { notes: PHRASE_B[bar - 8], vel: 0.84 };
  if (bar >= 12) return { notes: PHRASE_A[bar - 12], vel: 1 };
  return null;
}

function scheduleStep(stepIndex, t) {
  const bar = Math.floor(stepIndex / 16) % BARS;
  const s = stepIndex % 16;
  const chord = CHORDS[bar % 4];
  const section = bar < 4 ? 0 : bar < 8 ? 1 : bar < 12 ? 2 : 3;

  if (s === 0) {
    pad(t, [chord.tones[0], chord.tones[1], chord.tones[2]], STEP_DUR * 16);
    if (bar === 0 || bar === 8) crash(t, 0.9);
  }

  // 鼓组
  if (s === 0 || s === 4 || s === 8 || s === 12) kick(t, s === 0 ? 1 : 0.92);
  if (s === 10 && bar % 2 === 1) kick(t, 0.65);
  if (s === 4 || s === 12) snare(t, 1);

  if (s % 2 === 0) {
    const open = s === 14 && bar % 4 === 3;
    hat(t, s % 4 === 2 ? 0.95 : 0.6, open);
  } else if (section >= 1) {
    hat(t, 0.32);
  }

  if (bar === BARS - 1) {
    if (s === 8) riser(t, STEP_DUR * 8);
    if (s === 13 || s === 14 || s === 15) snare(t, 0.45 + (s - 13) * 0.2);
  }

  // 低音
  const bassOffset = BASS_PATTERN[s];
  if (bassOffset !== null) {
    bass(t, chord.bass + bassOffset, STEP_DUR * 1.35, s === 0 ? 1 : 0.88);
  }

  // 分解和弦
  const arp = ARP_PATTERN[s];
  if (arp !== null) {
    const octave = arp >= 4 ? 12 : 0;
    pluck(t, chord.tones[arp % 4] + octave, s % 4 === 0 ? 0.95 : 0.72);
  }

  // 主旋律
  const melody = melodyForBar(bar);
  if (melody) {
    for (const [start, midi, len] of melody.notes) {
      if (start === s) lead(t, midi, STEP_DUR * len * 0.92, melody.vel);
    }
  }
}

function scheduler() {
  if (!ctx || ctx.state !== 'running') return;
  if (nextStepTime < ctx.currentTime - 0.15) nextStepTime = ctx.currentTime + 0.06;
  while (nextStepTime < ctx.currentTime + LOOKAHEAD) {
    scheduleStep(step, nextStepTime);
    nextStepTime += STEP_DUR;
    step = (step + 1) % TOTAL_STEPS;
  }
}

function startClock() {
  if (!ctx) return;
  hasStarted = true;
  nextStepTime = ctx.currentTime + 0.06;
  if (timerId === null) timerId = setInterval(scheduler, TICK_MS);
  scheduler();
}

function setMaster(on) {
  if (!master) return;
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setTargetAtTime(on ? MASTER_LEVEL : 0, now, 0.08);
}

/* ---------- 开关按钮与自动播放 ---------- */

function syncUI() {
  if (!button) return;
  const blocked = enabled && ctx && ctx.state !== 'running';
  button.classList.remove('is-on', 'is-off', 'is-waiting');
  if (!enabled) {
    button.textContent = '♪ 音乐 关';
    button.classList.add('is-off');
    button.setAttribute('aria-pressed', 'false');
  } else if (ctx && ctx.state === 'running') {
    button.textContent = '♪ 音乐 开';
    button.classList.add('is-on');
    button.setAttribute('aria-pressed', 'true');
  } else {
    button.textContent = '♪ 点此开启音乐';
    button.classList.add('is-waiting');
    button.setAttribute('aria-pressed', 'false');
  }
  if (hint) hint.classList.toggle('is-visible', Boolean(blocked));
}

function resumeAndPlay() {
  if (!ctx || !enabled) return;
  ctx
    .resume()
    .then(() => {
      if (ctx.state === 'running') {
        if (timerId === null) startClock();
        setMaster(true);
      }
      syncUI();
    })
    .catch(() => syncUI());
}

function mountHint() {
  hint = document.createElement('div');
  hint.className = 'bgm-hint';
  hint.setAttribute('role', 'status');
  hint.textContent = '♪ 点击页面任意处，开启背景音乐';
  document.body.appendChild(hint);
}

function mountButton() {
  button = document.createElement('button');
  button.type = 'button';
  button.className = 'bgm-toggle';
  button.setAttribute('aria-label', '背景音乐开关');
  document.body.appendChild(button);
  button.addEventListener('click', () => {
    if (!ctx) return;
    // 音乐从未真正开始过（被自动播放策略拦截）：这次点击只负责「开启音乐」，不切换成关闭
    if (enabled && !hasStarted) {
      resumeAndPlay();
      return;
    }
    enabled = !enabled;
    writePref(enabled);
    if (enabled) resumeAndPlay();
    else setMaster(false);
    syncUI();
  });
}

export function initBGM() {
  if (initialized) return;
  initialized = true;

  mountButton();
  mountHint();
  if (!ensureContext()) {
    button.hidden = true;
    hint.hidden = true;
    return;
  }

  if (enabled) resumeAndPlay();
  syncUI();

  // 任意一次点击/按键/触摸都尝试解锁音频（应对浏览器自动播放限制）
  const unlock = () => {
    if (!enabled) return;
    if (ctx && ctx.state !== 'running') resumeAndPlay();
  };
  ['pointerdown', 'touchstart', 'keydown'].forEach((type) => {
    window.addEventListener(type, unlock, { capture: true, passive: true });
  });

  // 切到后台暂停，回到前台继续
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) {
      if (ctx.state === 'running') ctx.suspend();
      syncUI();
      return;
    }
    if (enabled) {
      ctx
        .resume()
        .then(() => {
          if (ctx.state === 'running') {
            nextStepTime = ctx.currentTime + 0.06;
            if (timerId === null) startClock();
            setMaster(true);
          }
          syncUI();
        })
        .catch(() => syncUI());
    }
  });
}
