/**
 * Sistem audio Web Audio API untuk Petualangan Matematika 5.
 * Mencakup efek suara klik, jawaban benar, jawaban salah, buka lencana,
 * selesai sesi, serta musik latar belakang ceria (marimba/kotak musik).
 */

let audioCtx: AudioContext | null = null;
let bgmTimer: number | null = null;
let bgmStep = 0;
let bgmRunning = false;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.09
) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

/** Efek suara klik tombol yang renyah dan ramah */
export function playClickSound(muted: boolean) {
  if (muted) return;
  playTone(620, 0, 0.045, 'triangle', 0.055);
  playTone(840, 0.02, 0.045, 'sine', 0.035);
}

/** Efek suara jawaban benar (akord ceria naik) */
export function playCorrectSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0, 0.13, 'triangle', 0.11); // C5
  playTone(659.25, 0.075, 0.15, 'triangle', 0.11); // E5
  playTone(783.99, 0.15, 0.22, 'triangle', 0.12); // G5
  playTone(1046.5, 0.22, 0.26, 'sine', 0.08); // C6 sparkle
}

/** Efek suara jawaban salah (lembut, tidak mengejutkan anak) */
export function playWrongSound(muted: boolean) {
  if (muted) return;
  playTone(290, 0, 0.14, 'triangle', 0.07);
  playTone(235, 0.11, 0.22, 'sine', 0.075);
}

/** Efek suara khusus saat membuka lencana baru */
export function playBadgeUnlockSound(muted: boolean) {
  if (muted) return;
  playTone(587.33, 0, 0.12, 'triangle', 0.11); // D5
  playTone(783.99, 0.09, 0.12, 'triangle', 0.11); // G5
  playTone(987.77, 0.18, 0.14, 'triangle', 0.11); // B5
  playTone(1174.66, 0.27, 0.34, 'sine', 0.12); // D6
}

/** Efek suara selesai satu sesi kuis */
export function playFinishSound(muted: boolean, highScore: boolean) {
  if (muted) return;
  if (highScore) {
    playTone(523.25, 0, 0.14, 'triangle', 0.11);
    playTone(659.25, 0.1, 0.14, 'triangle', 0.11);
    playTone(783.99, 0.2, 0.16, 'triangle', 0.11);
    playTone(1046.5, 0.31, 0.38, 'triangle', 0.12);
    playTone(1318.5, 0.42, 0.42, 'sine', 0.07);
  } else {
    playTone(440, 0, 0.15, 'triangle', 0.09);
    playTone(523.25, 0.12, 0.24, 'triangle', 0.09);
  }
}

// =========================================================
// MUSIK LATAR BELAKANG CERIA (Loop Marimba/Kotak Musik)
// Tangga nada C Mayor ceria, tempo ringan ~118 BPM
// =========================================================
const MELODY_NOTES: (number | null)[] = [
  523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
  698.46, 880.0, 783.99, null,    // F5 A5 G5 -
  587.33, 698.46, 880.0, 698.46,  // D5 F5 A5 F5
  783.99, 659.25, 523.25, null,   // G5 E5 C5 -
  659.25, 783.99, 1046.5, 783.99, // E5 G5 C6 G5
  880.0, 783.99, 698.46, null,    // A5 G5 F5 -
  587.33, 659.25, 783.99, 587.33, // D5 E5 G5 D5
  523.25, null, 523.25, null,     // C5 - C5 -
];

const BASS_NOTES: Record<number, number> = {
  0: 261.63,  // C4
  4: 174.61,  // F3
  8: 220.0,   // A3
  12: 196.0,  // G3
  16: 261.63, // C4
  20: 174.61, // F3
  24: 196.0,  // G3
  28: 261.63, // C4
};

function scheduleBgmStep() {
  if (!bgmRunning) return;
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;

  const idx = bgmStep % MELODY_NOTES.length;
  const melodyFreq = MELODY_NOTES[idx];
  const bassFreq = BASS_NOTES[idx];

  if (melodyFreq) {
    // Suara lembut seperti marimba / bell
    playTone(melodyFreq, 0, 0.24, 'sine', 0.028);
    playTone(melodyFreq * 2, 0, 0.08, 'triangle', 0.006);
  }
  if (bassFreq) {
    playTone(bassFreq, 0, 0.55, 'triangle', 0.02);
  }

  bgmStep = (bgmStep + 1) % MELODY_NOTES.length;
}

export function startBackgroundMusic() {
  if (typeof window === 'undefined') return;
  const ctx = getCtx();
  if (!ctx) return;
  if (bgmRunning) return;
  bgmRunning = true;
  // Mulai pelan di langkah saat ini
  scheduleBgmStep();
  bgmTimer = window.setInterval(scheduleBgmStep, 260);
}

export function stopBackgroundMusic() {
  bgmRunning = false;
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

export function isBackgroundMusicPlaying(): boolean {
  return bgmRunning;
}
