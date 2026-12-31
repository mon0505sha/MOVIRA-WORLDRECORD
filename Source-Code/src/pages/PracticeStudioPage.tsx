import React, { useMemo, useState } from 'react';
import { Award, CalendarPlus, CheckCircle2, HelpCircle, RefreshCw, Save, XCircle } from 'lucide-react';
import { FolkMusicLibraryCard } from '../components/FolkMusicLibraryCard';
import { RhythmMetronomeCard } from '../components/RhythmMetronomeCard';
import { FOLK_DANCE_CATALOG, FOLK_QUIZ_QUESTIONS } from '../data/folkDanceCatalog';
import type { QuizCategory } from '../models/danceModels';

const QUIZ_CATEGORIES: ('All' | QuizCategory)[] = [
  'All',
  'Tamil Folk & Classical',
  'Indian Folk',
  'World Folk & Rhythms',
];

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
  const [quizCategory, setQuizCategory] = useState<'All' | QuizCategory>('All');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answersById, setAnswersById] = useState<Record<string, number>>({});
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const [selectedDanceId, setSelectedDanceId] = useState(FOLK_DANCE_CATALOG[0].id);
  const [logMinutes, setLogMinutes] = useState(15);
  const [notes, setNotes] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const activeQuestions = useMemo(() => {
    if (quizCategory === 'All') return FOLK_QUIZ_QUESTIONS;
    return FOLK_QUIZ_QUESTIONS.filter((q) => q.category === quizCategory);
  }, [quizCategory]);

  const question = activeQuestions[quizIndex] ?? activeQuestions[0];

  const handleSelectCategory = (cat: 'All' | QuizCategory) => {
    setQuizCategory(cat);
    setQuizIndex(0);
    setSelectedOption(null);
    setAnswersById({});
    setQuizScore(0);
    setQuizDone(false);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setAnswersById((prev) => ({ ...prev, [question.id]: idx }));
    if (idx === question.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex < activeQuestions.length - 1) {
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
    setAnswersById({});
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

  const progressPct = Math.round(((quizIndex + (selectedOption !== null ? 1 : 0)) / activeQuestions.length) * 100);

  return (
    <div className="page-scroll">
      <h1 style={{ margin: '0 0 4px', fontSize: 24, fontWeight: 900 }}>Practice Studio & Quizzes</h1>
      <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--text-muted)' }}>
        Train your timing, test your folk dance knowledge, and log practice sessions.
      </p>

      {/* Interactive Folk Dance Quiz */}
      <div className="card" style={{ padding: 18, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 16 }}>
            <HelpCircle size={18} color="var(--primary)" /> Folk Dance Quiz
          </span>
          <span
            style={{
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              fontWeight: 800,
              fontSize: 12,
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            Score: {quizScore}/{activeQuestions.length}
          </span>
        </div>

        {/* Category Filter */}
        <div className="h-scroll" style={{ marginBottom: 12 }}>
          {QUIZ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${quizCategory === cat ? 'active' : ''}`}
              onClick={() => handleSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {quizDone ? (
          <div>
            <div style={{ textAlign: 'center', padding: '8px 0 14px' }}>
              <Award size={44} color="var(--secondary)" style={{ margin: '0 auto 8px' }} />
              <div className="font-display" style={{ fontSize: 22, fontWeight: 900 }}>
                Quiz Complete!
              </div>
              <div style={{ fontSize: 15, marginTop: 4 }}>
                You scored <strong>{quizScore}</strong> out of {activeQuestions.length} (
                {Math.round((quizScore / activeQuestions.length) * 100)}%)
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, marginBottom: 14 }}>
                Personal Best: {Math.max(quizBestScore, quizScore)}/{FOLK_QUIZ_QUESTIONS.length}
              </div>
              <button type="button" className="btn btn-primary" onClick={handleRestartQuiz}>
                <RefreshCw size={15} /> Play Again
              </button>
            </div>

            {/* Answer Review */}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
              <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 10 }}>
                Review Correct Answers
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {activeQuestions.map((q, idx) => {
                  const chosen = answersById[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      style={{
                        padding: 12,
                        borderRadius: 12,
                        background: 'var(--surface-alt)',
                        border: `1px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}`,
                      }}
                    >
                      <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 4 }}>
                        {idx + 1}. {q.question}
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>
                        Correct Answer: {q.options[q.correctIndex]}
                      </div>
                      {!isCorrect && chosen !== undefined && (
                        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--danger)' }}>
                          Your Answer: {q.options[chosen]}
                        </div>
                      )}
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                        {q.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
              <span>{question.category}</span>
              <span>
                Question {quizIndex + 1} of {activeQuestions.length}
              </span>
            </div>
            <div className="progress-track" style={{ marginBottom: 14 }}>
              <div className="progress-fill" style={{ width: `${progressPct}%`, background: 'var(--primary)' }} />
            </div>

            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, lineHeight: 1.4 }}>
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
                    bg = 'rgba(42, 123, 76, 0.15)';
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
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && <CheckCircle2 size={16} color="var(--success)" />}
                    {selectedOption !== null && isSelected && !isCorrect && <XCircle size={16} color="var(--danger)" />}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div style={{ marginTop: 12 }}>
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--surface-alt)',
                    fontSize: 13,
                    color: 'var(--text-muted)',
                    lineHeight: 1.45,
                    marginBottom: 10,
                  }}
                >
                  <strong style={{ color: 'var(--text)' }}>
                    {selectedOption === question.correctIndex ? 'Correct! ' : `Correct Answer: ${question.options[question.correctIndex]} — `}
                  </strong>
                  {question.explanation}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-primary" onClick={handleNextQuestion}>
                    {quizIndex < activeQuestions.length - 1 ? 'Next Question' : 'See Score & Review'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Metronome */}
      <RhythmMetronomeCard />

      {/* Traditional Folk Music Library */}
      <FolkMusicLibraryCard />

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
