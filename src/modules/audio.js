/**
 * Zero-asset procedural Web Audio UI feedback synthesizer.
 * Starts muted by default; only creates AudioContext on user toggle gesture.
 */

export function createAudioFeedback() {
  let enabled = false;
  let ctx = null;

  function ensureContext() {
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freq = 540, endFreq = 320, duration = 0.055, gainLevel = 0.04, type = 'sine' }) {
    if (!enabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  return {
    isEnabled: () => enabled,

    toggle() {
      enabled = !enabled;
      if (enabled) {
        ensureContext();
        playTone({ freq: 520, endFreq: 780, duration: 0.08, gainLevel: 0.045, type: 'triangle' });
      }
      return enabled;
    },

    click() {
      playTone({ freq: 620, endFreq: 260, duration: 0.045, gainLevel: 0.032, type: 'sine' });
    },

    hover() {
      playTone({ freq: 980, endFreq: 740, duration: 0.03, gainLevel: 0.012, type: 'sine' });
    },

    chime() {
      playTone({ freq: 587, endFreq: 880, duration: 0.14, gainLevel: 0.035, type: 'triangle' });
    },
  };
}
