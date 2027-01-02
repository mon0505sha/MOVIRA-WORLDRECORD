import type { FolkMusicTrack, GrooveStyle } from '../data/musicCatalog';

interface GrooveProfile {
  stepsPerBar: number;
  bassHits: number[];
  snareHits: number[];
  accentHits: number[];
  melodyPattern: number[];
  melodyOctave: number;
  melodyWave: OscillatorType;
  accentFreq: number;
  bassFreq: number;
}

const GROOVE_PROFILES: Record<GrooveStyle, GrooveProfile> = {
  thavil: {
    stepsPerBar: 12,
    bassHits: [0, 3, 6, 9],
    snareHits: [1, 4, 7, 10, 11],
    accentHits: [0, 6],
    melodyPattern: [0, 2, 4, 3, 2, 4, 2, 1, 0, 2, 1, 0],
    melodyOctave: 1.5,
    melodyWave: 'sawtooth',
    accentFreq: 2600,
    bassFreq: 115,
  },
  mridangam: {
    stepsPerBar: 8,
    bassHits: [0, 4, 6],
    snareHits: [1, 3, 5, 7],
    accentHits: [0, 2, 4, 6],
    melodyPattern: [0, 1, 2, 4, 3, 2, 1, 0],
    melodyOctave: 1,
    melodyWave: 'sine',
    accentFreq: 3200,
    bassFreq: 105,
  },
  kolu: {
    stepsPerBar: 8,
    bassHits: [0, 4],
    snareHits: [0, 1, 3, 4, 6],
    accentHits: [1, 3, 5, 7],
    melodyPattern: [0, 2, 2, 4, 3, 2, 0, 1],
    melodyOctave: 1.25,
    melodyWave: 'triangle',
    accentFreq: 1650,
    bassFreq: 140,
  },
  salangai: {
    stepsPerBar: 8,
    bassHits: [0, 3, 4, 7],
    snareHits: [2, 6],
    accentHits: [0, 1, 2, 3, 4, 5, 6, 7],
    melodyPattern: [4, 3, 2, 1, 0, 2, 3, 4],
    melodyOctave: 1.2,
    melodyWave: 'triangle',
    accentFreq: 3900,
    bassFreq: 125,
  },
  dhol: {
    stepsPerBar: 8,
    bassHits: [0, 2, 3, 5],
    snareHits: [1, 4, 6, 7],
    accentHits: [0, 3, 6],
    melodyPattern: [0, 4, 3, 4, 2, 4, 1, 0],
    melodyOctave: 2,
    melodyWave: 'square',
    accentFreq: 2200,
    bassFreq: 85,
  },
  dholak: {
    stepsPerBar: 6,
    bassHits: [0, 3, 4],
    snareHits: [1, 2, 5],
    accentHits: [0, 3],
    melodyPattern: [0, 1, 3, 4, 3, 2],
    melodyOctave: 1.25,
    melodyWave: 'triangle',
    accentFreq: 2900,
    bassFreq: 130,
  },
  flamenco: {
    stepsPerBar: 12,
    bassHits: [0, 6, 10],
    snareHits: [3, 8, 10],
    accentHits: [0, 3, 6, 8, 10],
    melodyPattern: [0, 1, 2, 4, 3, 2, 1, 0, 4, 3, 1, 0],
    melodyOctave: 1,
    melodyWave: 'sawtooth',
    accentFreq: 1950,
    bassFreq: 110,
  },
  ipu: {
    stepsPerBar: 8,
    bassHits: [0, 1, 4],
    snareHits: [2, 6],
    accentHits: [0, 4],
    melodyPattern: [0, 0, 2, 1, 0, 3, 2, 0],
    melodyOctave: 0.75,
    melodyWave: 'sine',
    accentFreq: 1100,
    bassFreq: 78,
  },
};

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
    const profile = GROOVE_PROFILES[track.grooveStyle] ?? GROOVE_PROFILES.mridangam;
    const intervalMs = Math.max(130, Math.round(60000 / track.bpm / 2));

    const triggerNote = () => {
      if (!this.isPlaying) return;
      const ctx = this.ensureAudioContext();
      if (!ctx || !this.masterGain) return;

      const now = ctx.currentTime;
      const step = this.stepCount % profile.stepsPerBar;

      // 1. Tradition-specific bass drum hit
      if (profile.bassHits.includes(step)) {
        const drumOsc = ctx.createOscillator();
        const drumGain = ctx.createGain();
        drumOsc.type = 'sine';
        const isStrong = step === 0;
        drumOsc.frequency.setValueAtTime(profile.bassFreq * (isStrong ? 1.15 : 0.95), now);
        drumOsc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        drumGain.gain.setValueAtTime(isStrong ? 0.9 : 0.62, now);
        drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        drumOsc.connect(drumGain);
        drumGain.connect(this.masterGain);
        drumOsc.start(now);
        drumOsc.stop(now + 0.17);
      }

      // 2. Crisp slap / stick / palmas hit
      if (profile.snareHits.includes(step)) {
        const slapOsc = ctx.createOscillator();
        const slapGain = ctx.createGain();
        slapOsc.type = track.grooveStyle === 'kolu' ? 'triangle' : 'square';
        slapOsc.frequency.setValueAtTime(
          track.grooveStyle === 'kolu' ? 1480 : track.grooveStyle === 'flamenco' ? 920 : 420,
          now,
        );
        slapOsc.frequency.exponentialRampToValueAtTime(140, now + 0.05);
        slapGain.gain.setValueAtTime(track.grooveStyle === 'kolu' ? 0.28 : 0.16, now);
        slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        slapOsc.connect(slapGain);
        slapGain.connect(this.masterGain);
        slapOsc.start(now);
        slapOsc.stop(now + 0.07);
      }

      // 3. Salangai / Nattuvangam / Manjira metallic bell accent
      if (profile.accentHits.includes(step)) {
        const bellOsc = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bellOsc.type = 'sine';
        bellOsc.frequency.setValueAtTime(profile.accentFreq, now);
        bellGain.gain.setValueAtTime(track.grooveStyle === 'salangai' ? 0.14 : 0.1, now);
        bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        bellOsc.connect(bellGain);
        bellGain.connect(this.masterGain);
        bellOsc.start(now);
        bellOsc.stop(now + 0.09);
      }

      // 4. Tradition-specific melody (Nadaswaram / Flute / Tumbi / Flamenco Guitar / Chant)
      const scaleIdx = profile.melodyPattern[step % profile.melodyPattern.length] % track.synthScaleHz.length;
      const noteFreq = track.synthScaleHz[scaleIdx] * profile.melodyOctave;
      const melOsc = ctx.createOscillator();
      const melGain = ctx.createGain();
      melOsc.type = profile.melodyWave;
      melOsc.frequency.setValueAtTime(noteFreq, now);
      const peakGain = profile.melodyWave === 'sawtooth' || profile.melodyWave === 'square' ? 0.11 : 0.26;
      const decaySec = track.grooveStyle === 'flamenco' || track.grooveStyle === 'dhol' ? 0.15 : 0.24;
      melGain.gain.setValueAtTime(peakGain, now);
      melGain.gain.exponentialRampToValueAtTime(0.001, now + decaySec);
      melOsc.connect(melGain);
      melGain.connect(this.masterGain);
      melOsc.start(now);
      melOsc.stop(now + decaySec + 0.02);

      this.stepCount++;
      if (!this.repeat && this.stepCount >= profile.stepsPerBar * 4) {
        this.pause();
        this.onEndedCallback?.();
      }
    };

    triggerNote();
    this.synthTimer = window.setInterval(triggerNote, intervalMs);
  }
}

export const folkAudioPlayer = new FolkAudioPlayer();
