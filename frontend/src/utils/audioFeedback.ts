let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function isMuted(): boolean {
  return localStorage.getItem('satcomm_muted') === 'true';
}

function playTone(
  frequency: number,
  type: OscillatorType,
  duration: number,
  gainValue: number,
  startDelay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx || isMuted()) return;

  try {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + startDelay);

    gainNode.gain.setValueAtTime(0, ctx.currentTime + startDelay);
    gainNode.gain.linearRampToValueAtTime(gainValue, ctx.currentTime + startDelay + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startDelay + duration);

    oscillator.start(ctx.currentTime + startDelay);
    oscillator.stop(ctx.currentTime + startDelay + duration);
  } catch {
    // ignore audio errors
  }
}

export function playCorrectTone(): void {
  playTone(880, 'sine', 0.15, 0.3);
  playTone(1100, 'sine', 0.15, 0.2, 0.1);
}

export function playWrongTone(): void {
  playTone(180, 'square', 0.3, 0.15);
  playTone(150, 'square', 0.3, 0.1, 0.15);
}

export function playVictoryJingle(): void {
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    playTone(freq, 'sine', 0.25, 0.3, i * 0.15);
  });
}

export function playGameOverSound(): void {
  const notes = [400, 320, 250, 180];
  notes.forEach((freq, i) => {
    playTone(freq, 'sawtooth', 0.3, 0.2, i * 0.2);
  });
}

export function setMuted(muted: boolean): void {
  localStorage.setItem('satcomm_muted', String(muted));
}

export function getMuted(): boolean {
  return isMuted();
}
