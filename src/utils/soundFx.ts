class SoundFxEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTransitionWhoosh() {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.28);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.29);
    } catch {
      // ignore audio restrictions
    }
  }

  playKineticPop(pitchOffset = 0) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const baseFreq = 520 + pitchOffset * 60;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.35, now + 0.07);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // ignore
    }
  }

  playSuccessChime() {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.001, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.06, now + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.25);
      });
    } catch {
      // ignore
    }
  }

  playErrorTone() {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(165, now + 0.18);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    } catch {
      // ignore
    }
  }
}

export const soundFx = new SoundFxEngine();

// Keep active utterance reference to prevent premature garbage collection in Chromium/Android WebView
let activeUtterance: SpeechSynthesisUtterance | null = null;
let narrationSessionCounter = 0;

export interface NarrationCallbacks {
  onEnd?: () => void;
  onCharIndex?: (charIndex: number) => void;
  onUnavailable?: () => void;
}

export function estimateSpeechDurationSec(text: string, rate = 1): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // Indonesian speech averages ~2.0–2.2 words/sec at 1x rate
  const rawSec = words / (2.1 * Math.max(rate, 0.5));
  return Math.max(10, Math.ceil(rawSec) + 2);
}

export function speakNarration(
  text: string,
  rate = 1,
  enabled = true,
  callbacks?: NarrationCallbacks
) {
  narrationSessionCounter += 1;
  const sessionId = narrationSessionCounter;

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    callbacks?.onUnavailable?.();
    return;
  }

  window.speechSynthesis.cancel();
  activeUtterance = null;

  if (!enabled || !text) {
    callbacks?.onUnavailable?.();
    return;
  }

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    utterance.lang = 'id-ID';
    utterance.rate = Math.min(Math.max(rate, 0.75), 1.5);
    utterance.pitch = 1.02;

    utterance.onboundary = (event) => {
      if (sessionId !== narrationSessionCounter) return;
      if (typeof event.charIndex === 'number') {
        callbacks?.onCharIndex?.(event.charIndex);
      }
    };

    utterance.onend = () => {
      if (sessionId !== narrationSessionCounter) return;
      activeUtterance = null;
      callbacks?.onEnd?.();
    };

    utterance.onerror = () => {
      if (sessionId !== narrationSessionCounter) return;
      activeUtterance = null;
      callbacks?.onUnavailable?.();
    };

    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);

    // Some browsers silently fail to start speech if not triggered directly or voices aren't ready
    window.setTimeout(() => {
      if (sessionId !== narrationSessionCounter) return;
      if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending && activeUtterance === utterance) {
        activeUtterance = null;
        callbacks?.onUnavailable?.();
      }
    }, 800);
  } catch {
    activeUtterance = null;
    callbacks?.onUnavailable?.();
  }
}

export function stopNarration() {
  narrationSessionCounter += 1;
  activeUtterance = null;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
}
