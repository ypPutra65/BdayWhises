const activeFades = new WeakMap<HTMLAudioElement, number>();

export const TARGET_MUSIC_VOLUME = 0.78;

function cancelActiveFade(audio: HTMLAudioElement) {
  const existingRaf = activeFades.get(audio);
  if (existingRaf !== undefined) {
    cancelAnimationFrame(existingRaf);
    activeFades.delete(audio);
  }
}

/**
 * Smoothly fades background music in from silence (or current volume) up to target volume.
 * Falls back gracefully on platforms like iOS Safari where HTMLAudioElement.volume is read-only.
 */
export function fadeInMusic(
  audio: HTMLAudioElement | null,
  durationMs: number = 1600,
  resetTime: boolean = false
): Promise<void> {
  if (!audio) return Promise.resolve();

  cancelActiveFade(audio);

  if (resetTime) {
    audio.currentTime = 0;
  }

  const startVol = audio.paused ? 0 : audio.volume;
  try {
    audio.volume = startVol;
  } catch {
    // Ignore on read-only volume browsers
  }

  const playPromise = audio.play();

  const startTime = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / durationMs);
    // Smooth sine ease-out curve
    const eased = Math.sin((progress * Math.PI) / 2);
    const nextVol = startVol + (TARGET_MUSIC_VOLUME - startVol) * eased;

    try {
      audio.volume = Math.min(1, Math.max(0, nextVol));
    } catch {
      activeFades.delete(audio);
      return;
    }

    if (progress < 1 && !audio.paused) {
      activeFades.set(audio, requestAnimationFrame(step));
    } else {
      activeFades.delete(audio);
    }
  };

  activeFades.set(audio, requestAnimationFrame(step));

  if (playPromise !== undefined) {
    return playPromise.catch((err) => {
      cancelActiveFade(audio);
      throw err;
    });
  }

  return Promise.resolve();
}

/**
 * Smoothly fades background music down to 0 before pausing so stop/mute is never abrupt.
 */
export function fadeOutAndPauseMusic(
  audio: HTMLAudioElement | null,
  durationMs: number = 700,
  onPaused?: () => void
): void {
  if (!audio) return;

  cancelActiveFade(audio);

  if (audio.paused) {
    onPaused?.();
    return;
  }

  const startVol = audio.volume;
  const startTime = performance.now();
  let checkedMutability = false;

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / durationMs);
    const eased = 1 - Math.sin((progress * Math.PI) / 2);
    const nextVol = Math.max(0, startVol * eased);

    try {
      audio.volume = nextVol;
      // Detect iOS Safari read-only volume on first tick so pause is immediate rather than delayed
      if (!checkedMutability && progress > 0.05 && startVol > 0.1 && audio.volume === startVol) {
        activeFades.delete(audio);
        audio.pause();
        onPaused?.();
        return;
      }
      checkedMutability = true;
    } catch {
      activeFades.delete(audio);
      audio.pause();
      onPaused?.();
      return;
    }

    if (progress < 1 && !audio.paused) {
      activeFades.set(audio, requestAnimationFrame(step));
    } else {
      activeFades.delete(audio);
      audio.pause();
      onPaused?.();
    }
  };

  activeFades.set(audio, requestAnimationFrame(step));
}
