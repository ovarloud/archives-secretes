const SOUND_PREF_KEY = 'archives_secretes_sound_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_PREF_KEY);
    return raw !== '0';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'triangle',
  gainPeak = 0.08,
  endFreq?: number,
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playFolderOpen(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 190, 0, 0.09, 'triangle', 0.05, 110);
  playTone(ctx, 320, 0.04, 0.08, 'sine', 0.035, 240);
}

export function playPinClick(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 620, 0, 0.045, 'triangle', 0.045, 260);
}

export function playContradiction(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  // Dramatic detective chord sting
  playTone(ctx, 146.83, 0, 0.28, 'sawtooth', 0.055, 138.59);
  playTone(ctx, 220, 0.02, 0.26, 'triangle', 0.07);
  playTone(ctx, 440, 0.14, 0.36, 'triangle', 0.08);
  playTone(ctx, 554.37, 0.16, 0.36, 'sine', 0.065);
  playTone(ctx, 659.25, 0.2, 0.45, 'sine', 0.07);
}

export function playErrorBuzz(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 165, 0, 0.14, 'sawtooth', 0.04, 135);
  playTone(ctx, 138, 0.11, 0.18, 'sawtooth', 0.035, 110);
}

export function playStampSolved(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  // Heavy rubber stamp thud followed by warm triad chime
  playTone(ctx, 120, 0, 0.14, 'sine', 0.12, 48);
  playTone(ctx, 392, 0.18, 0.28, 'triangle', 0.065);
  playTone(ctx, 493.88, 0.28, 0.32, 'triangle', 0.065);
  playTone(ctx, 587.33, 0.38, 0.48, 'sine', 0.075);
  playTone(ctx, 783.99, 0.48, 0.62, 'sine', 0.07);
}
