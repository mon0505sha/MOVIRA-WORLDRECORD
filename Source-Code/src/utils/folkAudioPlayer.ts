import type { FolkMusicTrack } from '../data/musicCatalog';

/**
 * Reliable offline Web Audio folk synthesizer tailored per dance tradition
 * (Thavil, Mridangam, Kolu sticks, Salangai bells, Dhol, Dholak, Flamenco, Ipu).
 * Resumes AudioContext synchronously inside user click handlers for Android WebView.
 */
class FolkAudioPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimer: number | null = null;
  private stepCount = 0;
  private volume = 0.8;
  private repeat = true;
  private activeTrack: FolkMusicTrack | null = null;
  private isPlaying = false;
  private onEndedCallback: (() => void) | null = null;

  public setOnEnded(cb: (() => void) | null): void {
    this.onEndedCallback = cb;
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume * 0.6, this.ctx.currentTime);
    }
  }

  public setRepeat(shouldRepeat: boolean): void {
    this.repeat = shouldRepeat;
  }

  public play(track: FolkMusicTrack): void {
    this.stop();
    this.activeTrack = track;
    this.isPlaying = true;
    this.stepCount = 0;
    this.ensureAudioContext();
    this.startSynthGroove(track);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
  }

  public resume(): void {
    if (!this.activeTrack) return;
    this.isPlaying = true;
    this.ensureAudioContext();
    this.startSynthGroove(this.activeTrack);
  }

  public stop(): void {
    this.pause();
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
      this.masterGain.gain.setValueAtTime(this.volume * 0.6, this.ctx.currentTime);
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
    const intervalMs = Math.max(150, Math.round(60000 / track.bpm / 2));

    const triggerNote = () => {
      if (!this.isPlaying) return;
      const ctx = this.ensureAudioContext();
      if (!ctx || !this.masterGain) return;

      const now = ctx.currentTime;
      const beat = this.stepCount % 8;

      // 1. Tradition-specific bass/drum hit
      const isDownbeat = beat === 0 || beat === 4;
      const isOffbeat = beat === 2 || beat === 6;

      if (isDownbeat || isOffbeat || (track.grooveStyle === 'dhol' && beat === 3)) {
        const drumOsc = ctx.createOscillator();
        const drumGain = ctx.createGain();
        drumOsc.type = track.grooveStyle === 'flamenco' ? 'triangle' : 'sine';

        const baseFreq =
          track.grooveStyle === 'thavil' || track.grooveStyle === 'dhol'
            ? isDownbeat
              ? 120
              : 190
            : track.grooveStyle === 'ipu'
              ? 95
              : 145;

        drumOsc.frequency.setValueAtTime(baseFreq, now);
        drumOsc.frequency.exponentialRampToValueAtTime(48, now + 0.13);
        drumGain.gain.setValueAtTime(isDownbeat ? 0.85 : 0.48, now);
        drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        drumOsc.connect(drumGain);
        drumGain.connect(this.masterGain);
        drumOsc.start(now);
        drumOsc.stop(now + 0.16);
      }

      // 2. Crisp Stick / Salangai / Nattuvangam accent
      if (
        (track.grooveStyle === 'kolu' ||
          track.grooveStyle === 'salangai' ||
          track.grooveStyle === 'mridangam') &&
        beat % 2 === 1
      ) {
        const bellOsc = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bellOsc.type = 'square';
        bellOsc.frequency.setValueAtTime(track.grooveStyle === 'kolu' ? 1280 : 2100, now);
        bellGain.gain.setValueAtTime(0.14, now);
        bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        bellOsc.connect(bellGain);
        bellGain.connect(this.masterGain);
        bellOsc.start(now);
        bellOsc.stop(now + 0.06);
      }

      // 3. Traditional raga / pentatonic melody
      const noteFreq = track.synthScaleHz[this.stepCount % track.synthScaleHz.length];
      const melOsc = ctx.createOscillator();
      const melGain = ctx.createGain();
      melOsc.type = track.grooveStyle === 'thavil' ? 'sawtooth' : 'triangle';
      melOsc.frequency.setValueAtTime(noteFreq, now);
      melGain.gain.setValueAtTime(track.grooveStyle === 'thavil' ? 0.15 : 0.25, now);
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
