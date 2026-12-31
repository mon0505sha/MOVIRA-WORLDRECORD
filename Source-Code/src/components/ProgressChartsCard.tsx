import React from 'react';
import { BarChart3, PieChart } from 'lucide-react';
import type { PracticeLogEntry } from '../models/danceModels';
import {
  computeCategoryMastery,
  computeWeeklyPracticeSeries,
} from '../utils/progressAnalytics';

interface ProgressChartsCardProps {
  completedStepIds: string[];
  practiceLogs: PracticeLogEntry[];
}

export const ProgressChartsCard: React.FC<ProgressChartsCardProps> = ({
  completedStepIds,
  practiceLogs,
}) => {
  const weeklySeries = computeWeeklyPracticeSeries(practiceLogs);
  const maxMinutes = Math.max(30, ...weeklySeries.map((d) => d.minutes));
  const categoryMastery = computeCategoryMastery(completedStepIds);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
      {/* 7-Day Weekly Practice Bar Chart */}
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 800, fontSize: 15 }}>
            <BarChart3 size={17} color="var(--primary)" /> Weekly Practice Activity
          </span>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>
            Last 7 Days (min)
          </span>
        </div>

        <svg viewBox="0 0 320 120" style={{ width: '100%', height: 120, display: 'block' }} aria-label="Weekly practice bar chart">
          <line x1={8} y1={92} x2={312} y2={92} stroke="var(--border)" strokeWidth="1" />
          {weeklySeries.map((point, idx) => {
            const barWidth = 26;
            const gap = 18;
            const x = 16 + idx * (barWidth + gap);
            const barHeight = point.minutes === 0 ? 4 : Math.max(10, Math.round((point.minutes / maxMinutes) * 72));
            const y = 92 - barHeight;
            return (
              <g key={point.isoDate}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx={6}
                  fill={point.minutes > 0 ? 'var(--primary)' : 'var(--surface-muted)'}
                />
                {point.minutes > 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={y - 4}
                    textAnchor="middle"
                    fontSize={9}
                    fontWeight={800}
                    fill="var(--text)"
                  >
                    {point.minutes}m
                  </text>
                )}
                <text
                  x={x + barWidth / 2}
                  y={108}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={700}
                  fill="var(--text-muted)"
                >
                  {point.dayLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Category Mastery Radial Chart */}
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800, fontSize: 15, marginBottom: 14 }}>
          <PieChart size={17} color="var(--secondary)" /> Mastery by Dance Category
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {categoryMastery.map((cat) => (
            <div key={cat.label} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: '50%',
                  margin: '0 auto 8px',
                  background: `conic-gradient(${cat.color} ${cat.pct * 3.6}deg, var(--surface-muted) 0deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: 'var(--surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: 12,
                  }}
                >
                  {cat.pct}%
                </div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 800, lineHeight: 1.25 }}>{cat.label}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                {cat.completed}/{cat.total} steps
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
