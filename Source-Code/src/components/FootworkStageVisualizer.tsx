import React from 'react';
import type { StepCountCue } from '../models/danceModels';

interface FootworkStageVisualizerProps {
  cue: StepCountCue;
  accentColor: string;
  mirrored?: boolean;
}

export const FootworkStageVisualizer: React.FC<FootworkStageVisualizerProps> = ({
  cue,
  accentColor,
  mirrored = false,
}) => {
  const width = 320;
  const height = 196;
  const centerX = width / 2;
  const centerY = height / 2 + 6;
  const spanX = width * 0.33;
  const spanY = height * 0.29;

  const leftX = centerX + (mirrored ? -cue.leftFoot.x : cue.leftFoot.x) * spanX;
  const leftY = centerY + cue.leftFoot.y * spanY;

  const rightX = centerX + (mirrored ? -cue.rightFoot.x : cue.rightFoot.x) * spanX;
  const rightY = centerY + cue.rightFoot.y * spanY;

  return (
    <div
      className="card"
      style={{
        background: 'var(--surface-alt)',
        padding: '10px 12px',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 999,
            background: cue.isAccented ? accentColor : 'var(--surface-muted)',
            color: cue.isAccented ? '#ffffff' : 'var(--text)',
          }}
        >
          Count {cue.countLabel}
          {cue.isAccented ? ' • Accent' : ''}
        </span>
        {mirrored && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 9px',
              borderRadius: 10,
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
            }}
          >
            Mirrored
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 185, display: 'block' }}
        aria-label="Footwork stage diagram"
      >
        <line x1={24} y1={centerY} x2={width - 24} y2={centerY} stroke="var(--border)" strokeWidth="1.2" />
        <line x1={centerX} y1={16} x2={centerX} y2={height - 18} stroke="var(--border)" strokeWidth="1.2" />
        <circle cx={centerX} cy={centerY} r={52} fill="none" stroke={accentColor} strokeOpacity={0.22} strokeWidth="1.5" />

        {/* Left Foot */}
        <g style={{ transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }} transform={`translate(${leftX}, ${leftY})`}>
          <circle
            r={21}
            fill={cue.leftFoot.isLifted ? 'var(--surface)' : 'var(--tertiary)'}
            stroke="var(--tertiary)"
            strokeWidth={cue.leftFoot.isLifted ? 2.5 : 1.5}
          />
          <text
            textAnchor="middle"
            dy={cue.leftFoot.isLifted ? 1 : 5}
            fontSize={14}
            fontWeight={800}
            fill={cue.leftFoot.isLifted ? 'var(--tertiary)' : '#ffffff'}
          >
            L
          </text>
          {cue.leftFoot.isLifted && (
            <text textAnchor="middle" dy={13} fontSize={8} fontWeight={800} fill="var(--tertiary)">
              UP
            </text>
          )}
        </g>

        {/* Right Foot */}
        <g style={{ transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }} transform={`translate(${rightX}, ${rightY})`}>
          <circle
            r={21}
            fill={cue.rightFoot.isLifted ? 'var(--surface)' : accentColor}
            stroke={accentColor}
            strokeWidth={cue.rightFoot.isLifted ? 2.5 : 1.5}
          />
          <text
            textAnchor="middle"
            dy={cue.rightFoot.isLifted ? 1 : 5}
            fontSize={14}
            fontWeight={800}
            fill={cue.rightFoot.isLifted ? accentColor : '#ffffff'}
          >
            R
          </text>
          {cue.rightFoot.isLifted && (
            <text textAnchor="middle" dy={13} fontSize={8} fontWeight={800} fill={accentColor}>
              UP
            </text>
          )}
        </g>
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 11,
          color: 'var(--text-muted)',
          fontWeight: 600,
        }}
      >
        <span>FRONT (Audience)</span>
        <span>● Left &nbsp; ● Right</span>
      </div>
    </div>
  );
};
