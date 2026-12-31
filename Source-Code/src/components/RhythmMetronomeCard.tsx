import React, { useEffect, useRef, useState } from 'react';
import { Minus, Play, Plus, Square, Volume2 } from 'lucide-react';
import { audioMetronome } from '../utils/audioMetronome';

interface RhythmPreset {
  name: string;
  bpm: number;
  beatsPerMeasure: number;
}

const RHYTHM_PRESETS: RhythmPreset[] = [
  { name: 'Bhangra Dhol (4/4)', bpm: 112, beatsPerMeasure: 4 },
  { name: 'Garba Chalti (6/8)', bpm: 104, beatsPerMeasure: 6 },
  { name: 'Sevillanas (3/4)', bpm: 126, beatsPerMeasure: 3 },
  { name: 'Kolo Wheel (2/4)', bpm: 124, beatsPerMeasure: 4 },
  { name: 'Hula Chant (4/4)', bpm: 88, beatsPerMeasure: 4 },
];

export const RhythmMetronomeCard: React.FC = () => {
  const [bpm, setBpm] = useState(112);
  const [beatsPerMeasure, setBeatsPerMeasure] = useState(4);
  const [activePreset, setActivePreset] = useState(RHYTHM_PRESETS[0].name);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setCurrentBeat(0);
      return;
    }

    const intervalMs = Math.max(250, Math.round(60000 / bpm));
    let beat = 0;

    const tick = () => {
      beat = (beat % beatsPerMeasure) + 1;
      setCurrentBeat(beat);
      if (soundEnabled) {
        audioMetronome.playBeat(beat === 1);
      }
    };

    tick();
    timerRef.current = window.setInterval(tick, intervalMs);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPlaying, bpm, beatsPerMeasure, soundEnabled]);

  const applyPreset = (preset: RhythmPreset) => {
    setActivePreset(preset.name);
    setBpm(preset.bpm);
    setBeatsPerMeasure(preset.beatsPerMeasure);
  };

  return (
    <div className="card" style={{ padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800 }}>Folk Rhythm Metronome</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Audible WebAudio beat + visual pulse</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className={`chip ${soundEnabled ? 'active' : ''}`}
            onClick={() => setSoundEnabled((s) => !s)}
            title="Toggle sound"
          >
            <Volume2 size={14} /> {soundEnabled ? 'Sound On' : 'Muted'}
          </button>
          <span
            style={{
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              fontWeight: 900,
              fontSize: 13,
              padding: '5px 10px',
              borderRadius: 10,
            }}
          >
            {bpm} BPM
          </span>
        </div>
      </div>

      <div className="h-scroll" style={{ marginBottom: 16 }}>
        {RHYTHM_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            className={`chip ${activePreset === preset.name ? 'active' : ''}`}
            onClick={() => applyPreset(preset)}
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
        {Array.from({ length: beatsPerMeasure }).map((_, i) => {
          const beatNum = i + 1;
          const active = isPlaying && currentBeat === beatNum;
          const isAccent = beatNum === 1;
          return (
            <div
              key={beatNum}
              style={{
                width: active ? 40 : 32,
                height: active ? 40 : 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 13,
                transition: 'all 120ms ease',
                background: active
                  ? isAccent
                    ? 'var(--primary)'
                    : 'var(--secondary)'
                  : 'var(--surface-muted)',
                color: active ? '#ffffff' : 'var(--text-muted)',
                border: isAccent ? '2px solid var(--primary)' : '1px solid transparent',
              }}
            >
              {beatNum}
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <button
          type="button"
          className="btn btn-outline"
          style={{ padding: '8px 10px' }}
          onClick={() => setBpm((b) => Math.max(60, b - 4))}
          aria-label="Decrease BPM"
        >
          <Minus size={16} />
        </button>
        <input
          type="range"
          min={60}
          max={160}
          step={2}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          style={{ flex: 1, accentColor: 'var(--primary)' }}
          aria-label="Tempo BPM"
        />
        <button
          type="button"
          className="btn btn-outline"
          style={{ padding: '8px 10px' }}
          onClick={() => setBpm((b) => Math.min(160, b + 4))}
          aria-label="Increase BPM"
        >
          <Plus size={16} />
        </button>
      </div>

      <button
        type="button"
        className="btn btn-primary"
        style={{ width: '100%' }}
        onClick={() => setIsPlaying((p) => !p)}
      >
        {isPlaying ? <Square size={16} /> : <Play size={16} />}
        {isPlaying ? 'Stop Beat Pulse' : 'Start Beat Pulse'}
      </button>
    </div>
  );
};
