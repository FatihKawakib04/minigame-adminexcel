// WebAudio synthesizer matching legacy snd() frequencies and theme palettes.

export type SoundKind = 'tap' | 'ok' | 'bad' | 'coin' | 'star' | 'scare';
export type ThemeId = 'std' | 'malam' | 'sakura' | 'retro' | 'batik';

type ToneSpec = [freq: number, duration: number, type?: OscillatorType];

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) sharedCtx = new Ctor();
  return sharedCtx;
}

const OK_BY_THEME: Partial<Record<ThemeId, ToneSpec[]>> = {
  sakura: [[1568, 0.12], [2093, 0.12], [2637, 0.3]],
  batik: [[523, 0.14], [587, 0.14], [698, 0.14], [784, 0.14], [880, 0.3]],
  retro: [[440, 0.08, 'square'], [660, 0.08, 'square'], [880, 0.16, 'square']],
  malam: [[196, 0.2], [247, 0.2], [294, 0.4]],
};

const TAP_BY_THEME: Partial<Record<ThemeId, ToneSpec[]>> = {
  retro: [[1200, 0.02, 'square']],
  sakura: [[1800, 0.03]],
};

export function playSound(kind: SoundKind, enabled = true, theme: ThemeId = 'std'): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const seq: ToneSpec[] =
      kind === 'tap'
        ? TAP_BY_THEME[theme] ?? [[700, 0.04]]
        : kind === 'ok'
          ? OK_BY_THEME[theme] ?? [[523, 0.09], [659, 0.09], [784, 0.2]]
          : kind === 'bad'
            ? [[150, 0.28, 'sawtooth']]
            : kind === 'coin'
              ? [[988, 0.06], [1319, 0.14]]
              : kind === 'star'
                ? [[880, 0.1]]
                : [[55, 1.3, 'sawtooth'], [61, 1.3, 'square']];

    let t = ctx.currentTime;
    for (const [freq, dur, type] of seq) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type ?? 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(kind === 'scare' ? 0.2 : 0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
      if (kind !== 'scare') t += dur * 0.9;
    }
  } catch {
    // Ignore audio errors on locked/unsupported devices.
  }
}
