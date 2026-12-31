import React, { useState } from 'react';
import { Award, CalendarPlus, HelpCircle, RefreshCw, Save } from 'lucide-react';
import { RhythmMetronomeCard } from '../components/RhythmMetronomeCard';
import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';

interface PracticeStudioPageProps {
  quizBestScore: number;
  onRecordQuizScore: (score: number) => void;
  onLogPractice: (danceId: string, danceName: string, minutes: number, notes: string) => void;
}

export const PracticeStudioPage: React.FC<PracticeStudioPageProps> = ({
  quizBestScore,
  onRecordQuizScore,
  onLogPractice,
}) => {
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const [selectedDanceId, setSelectedDanceId] = useState(FOLK_DANCE_CATALOG[0].id);
  const [logMinutes, setLogMinutes] = useState(15);
  const [notes, setNotes] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const question = FOLK_QUIZ_QUESTIONS[quizIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex < FOLK_QUIZ_QUESTIONS.length - 1) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      onRecordQuizScore(quizScore);
      setQuizDone(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizDone(false);
  };

  const handleSaveLog = () => {
    const dance = FOLK_DANCE_CATALOG.find((d) => d.id === selectedDanceId) ?? FOLK_DANCE_CATALOG[0];
    onLogPractice(dance.id, dance.name, logMinutes, notes);
    setNotes('');
    setSavedNotice(`Saved ${logMinutes} min of ${dance.name}!`);
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <div className="page-scroll">
      <h1 style={{ margin: '0 0 4px', fontSize: 24, fontWeight: 900 }}>Practice Studio</h1>
      <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--text-muted)' }}>
        Train your timing, test cultural knowledge, and log sessions.
      </p>

      <RhythmMetronomeCard />

      {/* Cultural & Rhythm Quiz */}
      <div className="card" style={{ padding: 18, marginTop: 16 }}>
        {quizDone ? (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <Award size={44} color="var(--secondary)" style={{ margin: '0 auto 8px' }} />
            <div style={{ fontSize: 20, fontWeight: 900 }}>Quiz Complete!</div>
            <div style={{ fontSize: 15, marginTop: 4 }}>
              You scored <strong>{quizScore}</strong> out of {FOLK_QUIZ_QUESTIONS.length}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, marginBottom: 14 }}>
              Personal Best: {Math.max(quizBestScore, quizScore)}/{FOLK_QUIZ_QUESTIONS.length}
            </div>
            <button type="button" className="btn btn-primary" onClick={handleRestartQuiz}>
              <RefreshCw size={15} /> Play Again
            </button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 16 }}>
                <HelpCircle size={18} color="var(--primary)" /> Cultural Knowledge Check
              </span>
              <span style={{ fontWeight: 800, fontSize: 13, color: 'var(--primary)' }}>
                {quizIndex + 1}/{FOLK_QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, lineHeight: 1.4 }}>
              {question.question}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {question.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === question.correctIndex;
                let bg = 'var(--surface-alt)';
                let border = 'var(--border)';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    bg = 'rgba(46, 125, 50, 0.14)';
                    border = 'var(--success)';
                  } else if (isSelected) {
                    bg = 'rgba(198, 40, 40, 0.14)';
                    border = 'var(--danger)';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '11px 14px',
                      borderRadius: 12,
                      border: `1px solid ${border}`,
                      background: bg,
                      color: 'var(--text)',
                      fontWeight: 600,
                      fontSize: 14,
                      cursor: 'pointer',
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45, marginBottom: 10 }}>
                  {question.explanation}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-primary" onClick={handleNextQuestion}>
                    {quizIndex < FOLK_QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'See Score'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Practice Logger */}
      <div className="card" style={{ padding: 18, marginTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16, marginBottom: 12 }}>
          <CalendarPlus size={18} color="var(--primary)" /> Quick Practice Logger
        </div>

        <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Folk Tradition</label>
        <select
          value={selectedDanceId}
          onChange={(e) => setSelectedDanceId(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 12,
            border: '1px solid var(--border)',
            background: 'var(--surface-alt)',
            color: 'var(--text)',
            fontSize: 14,
            marginBottom: 12,
          }}
        >
          {FOLK_DANCE_CATALOG.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Session Duration: {logMinutes} min</div>
        <input
          type="range"
          min={5}
          max={60}
          step={5}
          value={logMinutes}
          onChange={(e) => setLogMinutes(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--primary)', marginBottom: 10 }}
        />

        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Practice reflection (optional)..."
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 12,
            border: '1px solid var(--border)',
            background: 'var(--surface-alt)',
            color: 'var(--text)',
            fontSize: 14,
            marginBottom: 12,
          }}
        />

        <button type="button" className="btn btn-tonal" style={{ width: '100%' }} onClick={handleSaveLog}>
          <Save size={16} /> Log Practice Session
        </button>

        {savedNotice && (
          <div style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--success)', textAlign: 'center' }}>
            {savedNotice}
          </div>
        )}
      </div>
    </div>
  );
};
