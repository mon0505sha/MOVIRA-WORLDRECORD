import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { PracticeLogEntry } from '../models/danceModels';

export interface DailyPracticePoint {
  dayLabel: string;
  isoDate: string;
  minutes: number;
}

export interface CategoryMasteryPoint {
  label: string;
  completed: number;
  total: number;
  pct: number;
  color: string;
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function computeWeeklyPracticeSeries(
  logs: PracticeLogEntry[],
  referenceDate = new Date(),
): DailyPracticePoint[] {
  const result: DailyPracticePoint[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(referenceDate);
    d.setDate(referenceDate.getDate() - offset);
    const isoDate = d.toISOString().slice(0, 10);
    const minutes = logs
      .filter((l) => l.timestamp.slice(0, 10) === isoDate)
      .reduce((sum, l) => sum + l.minutes, 0);
    result.push({
      dayLabel: DAY_NAMES[d.getDay()],
      isoDate,
      minutes,
    });
  }
  return result;
}

const TAMIL_IDS = new Set([
  'bharathanatyam',
  'karagattam',
  'kummi',
  'kolattam',
  'oyilattam',
  'mayilattam',
]);

const INDIAN_FOLK_IDS = new Set(['bhangra', 'garba', 'lavani', 'ghoomar', 'bihu']);

export function computeCategoryMastery(completedStepIds: string[]): CategoryMasteryPoint[] {
  const groups = [
    {
      label: 'Tamil Folk & Classical',
      dances: FOLK_DANCE_CATALOG.filter((d) => TAMIL_IDS.has(d.id)),
      color: '#A61C3C',
    },
    {
      label: 'North & West Indian',
      dances: FOLK_DANCE_CATALOG.filter((d) => INDIAN_FOLK_IDS.has(d.id)),
      color: '#D96B27',
    },
    {
      label: 'World Folk',
      dances: FOLK_DANCE_CATALOG.filter(
        (d) => !TAMIL_IDS.has(d.id) && !INDIAN_FOLK_IDS.has(d.id),
      ),
      color: '#284B7E',
    },
  ];

  return groups.map((g) => {
    const allSteps = g.dances.flatMap((d) => d.steps.map((s) => s.id));
    const completed = allSteps.filter((id) => completedStepIds.includes(id)).length;
    const total = allSteps.length;
    return {
      label: g.label,
      completed,
      total,
      pct: total === 0 ? 0 : Math.round((completed / total) * 100),
      color: g.color,
    };
  });
}
