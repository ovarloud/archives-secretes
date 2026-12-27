import type { UniverseId } from '../types/game';

const AMBIENCE_PREF_KEY = 'archives_secretes_ambience_v1';

export type AmbienceTheme = 'hub' | UniverseId;

interface AmbienceEngineState {
  ctx: AudioContext | null;
  masterGain: GainNode | null;
  activeNodes: Array<{ stop: () => void }>;
  intervalIds: number[];
  currentTheme: AmbienceTheme | null;
  running: boolean;
}

const state: AmbienceEngineState = {
  ctx: null,
  masterGain: null,
  activeNodes: [],
  intervalIds: [],
  currentTheme: null,
  running: false,
};

export function isAmbienceEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(AMBIENCE_PREF_KEY) !== '0';
  } catch {
    return true;
  }
}

export function setAmbienceEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AMBIENCE_PREF_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
  if (!enabled) {
    stopAmbience();
  }
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) return null;
    if (!state.ctx) {
      state.ctx = new AudioContextCtor();
      state.masterGain = state.ctx.createGain();
      state.masterGain.gain.setValueAtTime(0.0001, state.ctx.currentTime);
      state.masterGain.connect(state.ctx.destination);
    }
    if (state.ctx.state === 'suspended') {
      void state.ctx.resume();
    }
    return state.ctx;
  } catch {
    return null;
  }
}

function createNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i += 1) {
    const white = Math.random() * 2 - 1;
    // Soft pink-ish brown noise
    data[i] = (last + 0.04 * white) / 1.04;
    last = data[i];
    data[i] *= 2.2;
  }
  return buffer;
}

export function stopAmbience(): void {
  for (const id of state.intervalIds) {
    window.clearInterval(id);
  }
  state.intervalIds = [];

  if (state.ctx && state.masterGain) {
    const now = state.ctx.currentTime;
    try {
      state.masterGain.gain.cancelScheduledValues(now);
      state.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    } catch {
      // Ignore
    }
  }

  const toStop = state.activeNodes;
  state.activeNodes = [];
  window.setTimeout(() => {
    for (const node of toStop) {
      try {
        node.stop();
      } catch {
        // Already stopped
      }
    }
  }, 260);

  state.running = false;
  state.currentTheme = null;
}

function schedulePulse(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  duration: number,
  peak: number,
  type: OscillatorType = 'sine',
): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

export function startAmbience(theme: AmbienceTheme): void {
  if (!isAmbienceEnabled()) return;
  if (state.running && state.currentTheme === theme) return;

  stopAmbience();
  const ctx = getContext();
  if (!ctx || !state.masterGain) return;

  const now = ctx.currentTime;
  const bus = ctx.createGain();
  bus.gain.setValueAtTime(1, now);
  bus.connect(state.masterGain);

  state.activeNodes = [];
  state.intervalIds = [];
  state.currentTheme = theme;
  state.running = true;

  if (theme === 'hub') {
    // Warm wooden library resonance + gentle antique clock tick
    const drone = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const dg = ctx.createGain();
    drone.type = 'triangle';
    drone.frequency.setValueAtTime(73.42, now); // D2
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(180, now);
    dg.gain.setValueAtTime(0.06, now);
    drone.connect(lp);
    lp.connect(dg);
    dg.connect(bus);
    drone.start(now);
    state.activeNodes.push(drone);

    let tick = false;
    const id = window.setInterval(() => {
      if (!state.running || state.currentTheme !== 'hub') return;
      tick = !tick;
      schedulePulse(ctx, bus, tick ? 820 : 660, 0.04, 0.012, 'triangle');
    }, 1000);
    state.intervalIds.push(id);
  } else if (theme === 'alchemists') {
    // Soft candlelit rain/wind + mysterious minor fifth pad
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 4);
    noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(420, now);
    bp.Q.setValueAtTime(0.7, now);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.045, now);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(bus);
    noise.start(now);
    state.activeNodes.push(noise);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const pg = ctx.createGain();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(110, now); // A2
    osc2.frequency.setValueAtTime(164.81, now); // E3
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, now);
    pg.gain.setValueAtTime(0.032, now);
    osc1.connect(lp);
    osc2.connect(lp);
    lp.connect(pg);
    pg.connect(bus);
    osc1.start(now);
    osc2.start(now);
    state.activeNodes.push(osc1, osc2);

    const chimes = [440, 523.25, 392, 329.63];
    let idx = 0;
    const id = window.setInterval(() => {
      if (!state.running || state.currentTheme !== 'alchemists') return;
      schedulePulse(ctx, bus, chimes[idx % chimes.length], 2.2, 0.016, 'sine');
      idx += 1;
    }, 5200);
    state.intervalIds.push(id);
  } else if (theme === 'sector83') {
    // 1980s analog detuned synth pad + occasional distant oscilloscope sonar ping
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const sg = ctx.createGain();
    o1.type = 'sawtooth';
    o2.type = 'sawtooth';
    o1.frequency.setValueAtTime(65.41, now); // C2
    o2.frequency.setValueAtTime(65.72, now); // slight warm chorus detune
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(210, now);
    lp.Q.setValueAtTime(2.5, now);
    sg.gain.setValueAtTime(0.035, now);
    o1.connect(lp);
    o2.connect(lp);
    lp.connect(sg);
    sg.connect(bus);
    o1.start(now);
    o2.start(now);
    state.activeNodes.push(o1, o2);

    const id = window.setInterval(() => {
      if (!state.running || state.currentTheme !== 'sector83') return;
      schedulePulse(ctx, bus, 523.25, 1.4, 0.014, 'sine');
    }, 6400);
    state.intervalIds.push(id);
  } else {
    // Monnaie Royale: tense heist bass drone + quiet chronometer pulse
    const bass = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const bg = ctx.createGain();
    bass.type = 'sawtooth';
    bass.frequency.setValueAtTime(55, now); // A1
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(140, now);
    bg.gain.setValueAtTime(0.04, now);
    bass.connect(lp);
    lp.connect(bg);
    bg.connect(bus);
    bass.start(now);
    state.activeNodes.push(bass);

    let step = 0;
    const id = window.setInterval(() => {
      if (!state.running || state.currentTheme !== 'monnaie') return;
      step = (step + 1) % 4;
      schedulePulse(
        ctx,
        bus,
        step === 0 ? 110 : 92,
        0.16,
        step === 0 ? 0.038 : 0.02,
        'triangle',
      );
    }, 750);
    state.intervalIds.push(id);
  }

  state.masterGain.gain.cancelScheduledValues(now);
  state.masterGain.gain.setValueAtTime(0.0001, now);
  state.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.8);
}
