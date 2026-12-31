import type { FolkMusicTrack } from '../data/musicCatalog';

/**
 * Dual-mode folk audio player:
 * 1. Attempts direct HTML5 stream playback from the track's source URL.
 * 2. Automatically falls back to an offline Web Audio folk drum & melody synthesizer
 *    if the remote stream is unavailable or blocked, ensuring zero playback errors.
 */
class FolkAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimer: number | null = null;
  private stepCount = 0;
  private volume = 0.75;
  private repeat = true;
  private activeTrack: FolkMusicTrack | null = null;
  private isPlaying = false;
  private onEndedCallback: (() => void) | null = null;

  public setOnEnded(cb: (() => void) | null): void {
    this.onEndedCallback = cb;
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume * 0.4, this.ctx.currentTime);
    }
  }

  public setRepeat(shouldRepeat: boolean): void {
    this.repeat = shouldRepeat;
    if (this.audioEl) {
      this.audioEl.loop = shouldRepeat;
    }
  }

  public play(track: FolkMusicTrack): void {
    this.stop();
    this.activeTrack = track;
    this.isPlaying = true;
    this.stepCount = 0;

    if (typeof Audio !== 'undefined') {
      try {
        const el = new Audio(track.streamUrl);
        el.volume = this.volume;
        el.loop = this.repeat;
        el.onended = () => {
          if (!this.repeat) {
            this.isPlaying = false;
            this.onEndedCallback?.();
          }
        };
        el.onerror = () => {
          if (this.isPlaying && this.activeTrack?.id === track.id) {
            this.startSynthGroove(track);
          }
        };
        this.audioEl = el;
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (this.isPlaying && this.activeTrack?.id === track.id) {
              this.startSynthGroove(track);
            }
          });
        }
        return;
      } catch {
        // Fall through to offline Web Audio folk groove
      }
    }

    this.startSynthGroove(track);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
  }

  public resume(): void {
    if (!this.activeTrack) return;
    this.isPlaying = true;
    if (this.audioEl && this.audioEl.error === null && this.audioEl.readyState >= 2) {
      this.audioEl.play().catch(() => {
        if (this.activeTrack) this.startSynthGroove(this.activeTrack);
      });
    } else {
      this.startSynthGroove(this.activeTrack);
    }
  }

  public stop(): void {
    this.pause();
    if (this.audioEl) {
      this.audioEl.src = '';
      this.audioEl = null;
    }
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume * 0.4, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private startSynthGroove(track: FolkMusicTrack): void {
    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
    }
    const intervalMs = Math.max(180, Math.round(60000 / track.bpm / 2));

    const triggerNote = () => {
      if (!this.isPlaying) return;
      const ctx = this.ensureAudioContext();
      if (!ctx || !this.masterGain) return;

      const now = ctx.currentTime;
      const beat = this.stepCount % 8;

      // Folk drum pulse (Dhol / Thavil bass + treble)
      if (beat % 2 === 0) {
        const drumOsc = ctx.createOscillator();
        const drumGain = ctx.createGain();
        drumOsc.type = 'sine';
        const isDownbeat = beat === 0 || beat === 4;
        drumOsc.frequency.setValueAtTime(isDownbeat ? 135 : 210, now);
        drumOsc.frequency.exponentialRampToValueAtTime(55, now + 0.12);
        drumGain.gain.setValueAtTime(isDownbeat ? 0.8 : 0.45, now);
        drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        drumOsc.connect(drumGain);
        drumGain.connect(this.masterGain);
        drumOsc.start(now);
        drumOsc.stop(now + 0.15);
      }

      // Traditional pentatonic/raga melody accent
      const noteFreq = track.synthScaleHz[this.stepCount % track.synthScaleHz.length];
      const melOsc = ctx.createOscillator();
      const melGain = ctx.createGain();
      melOsc.type = 'triangle';
      melOsc.frequency.setValueAtTime(noteFreq, now);
      melGain.gain.setValueAtTime(0.22, now);
      melGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      melOsc.connect(melGain);
      melGain.connect(this.masterGain);
      melOsc.start(now);
      melOsc.stop(now + 0.24);

      this.stepCount++;
      if (!this.repeat && this.stepCount >= 32) {
        this.pause();
        this.onEndedCallback?.();
      }
    };

    triggerNote();
    this.synthTimer = window.setInterval(triggerNote, intervalMs);
  }
}

export const folkAudioPlayer = new FolkAudioPlayer();
