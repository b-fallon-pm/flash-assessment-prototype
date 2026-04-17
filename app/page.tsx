'use client';

import { useState } from 'react';
import { Level, Question } from '@/types';
import QuestionCard from '@/components/QuestionCard';
import ConfidenceBar from '@/components/ConfidenceBar';
import PlacementResult from '@/components/PlacementResult';

// ─── Question bank ────────────────────────────────────────────────────────────
const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What is the past tense of 'go'?",
    options: ['goed', 'went', 'gone', 'going'],
    correct: 1,
    difficulty: 'A1',
  },
  {
    id: 2,
    text: "Which word means the opposite of 'happy'?",
    options: ['glad', 'joyful', 'sad', 'cheerful'],
    correct: 2,
    difficulty: 'A1',
  },
  {
    id: 3,
    text: 'Choose the correct sentence:',
    options: [
      'She go to school every day.',
      'She going to school every day.',
      'She goes to school every day.',
      'She gone to school every day.',
    ],
    correct: 2,
    difficulty: 'A2',
  },
  {
    id: 4,
    text: "What does 'although' mean?",
    options: ['because', 'so', 'until', 'even though'],
    correct: 3,
    difficulty: 'A2',
  },
  {
    id: 5,
    text: 'Which sentence uses the present perfect correctly?',
    options: [
      'I have seen that film yesterday.',
      'I seen that film.',
      'I have saw that film.',
      'I have seen that film.',
    ],
    correct: 3,
    difficulty: 'B1',
  },
  {
    id: 6,
    text: "Choose the best word: 'The teacher gave a clear _____ of the new topic.'",
    options: ['talk', 'speech', 'conversation', 'explanation'],
    correct: 3,
    difficulty: 'B1',
  },
  {
    id: 7,
    text: "Which word best completes: 'The scientist\u2019s findings were _____; they changed the entire field.'",
    options: ['interesting', 'helpful', 'good', 'groundbreaking'],
    correct: 3,
    difficulty: 'B2',
  },
  {
    id: 8,
    text: 'Choose the sentence with the correct conditional form:',
    options: [
      'If I would have more time, I study.',
      'If I had more time, I will study.',
      'If I had more time, I would study.',
      'If I have more time, I would studied.',
    ],
    correct: 2,
    difficulty: 'B2',
  },
];

// ─── Adaptive logic constants ─────────────────────────────────────────────────

// Score adjustments per difficulty / correctness.
// levelScore runs 0–100; level zones: A1 <25, A2 25–50, B1 50–75, B2 ≥75.
const ADJUSTMENTS: Record<Level, { correct: number; wrong: number }> = {
  A1: { correct: 7, wrong: -9 },
  A2: { correct: 9, wrong: -7 },
  B1: { correct: 12, wrong: -4 },
  B2: { correct: 15, wrong: -2 },
};

// Confidence widths after each question is answered (index = questions answered so far).
// Starts broad (68) and narrows. At index 5 (after Q5) it drops to 13 → triggers early stop.
const CONFIDENCE_WIDTHS = [68, 55, 43, 32, 21, 13, 8, 6];

// Below this width the assessment ends early.
const EARLY_STOP_WIDTH = 20;

function scoreToLevel(score: number): Level {
  if (score < 25) return 'A1';
  if (score < 50) return 'A2';
  if (score < 75) return 'B1';
  return 'B2';
}

// ─── App ──────────────────────────────────────────────────────────────────────

type Phase = 'start' | 'question' | 'result';

export default function Home() {
  const [phase, setPhase] = useState<Phase>('start');
  const [questionIndex, setQuestionIndex] = useState(0);
  // Numeric position 0–100 used both for level mapping and bar centre
  const [levelScore, setLevelScore] = useState(40); // starts mid-A2
  const [confidenceWidth, setConfidenceWidth] = useState(CONFIDENCE_WIDTHS[0]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isEarlyStop, setIsEarlyStop] = useState(false);

  // Derived values
  const estimatedLevel = scoreToLevel(levelScore);
  const isHighConfidence = confidenceWidth <= EARLY_STOP_WIDTH;

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleStart = () => setPhase('question');

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return; // already answered

    const question = QUESTIONS[questionIndex];
    const isCorrect = answerIndex === question.correct;
    const delta = isCorrect
      ? ADJUSTMENTS[question.difficulty].correct
      : ADJUSTMENTS[question.difficulty].wrong;

    const newScore = Math.max(0, Math.min(100, levelScore + delta));
    const newWidth = CONFIDENCE_WIDTHS[questionIndex + 1] ?? 6;

    setSelectedAnswer(answerIndex);
    setLevelScore(newScore);
    setConfidenceWidth(newWidth);

    // Delay before advancing so the student sees correct/incorrect feedback
    setTimeout(() => {
      const nextIndex = questionIndex + 1;
      const shouldStop = newWidth <= EARLY_STOP_WIDTH || nextIndex >= QUESTIONS.length;

      if (shouldStop) {
        setIsEarlyStop(newWidth <= EARLY_STOP_WIDTH && nextIndex < QUESTIONS.length);
        setPhase('result');
      } else {
        setQuestionIndex(nextIndex);
        setSelectedAnswer(null);
      }
    }, 950);
  };

  const handleContinue = () => {
    // Reset for demo replay
    setPhase('start');
    setQuestionIndex(0);
    setLevelScore(40);
    setConfidenceWidth(CONFIDENCE_WIDTHS[0]);
    setSelectedAnswer(null);
    setIsEarlyStop(false);
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      {/* Header — visible during assessment and result */}
      {phase !== 'start' && (
        <header className="bg-white border-b-4 border-[#F5A800] shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: '#F5A800' }}
            >
              <span className="text-white font-bold text-xs leading-none">EAL</span>
            </div>
            <h1 className="text-gray-800 font-semibold text-base sm:text-lg leading-tight">
              EAL Secondary Proficiency Assessment
            </h1>
          </div>
        </header>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">

        {/* ── Start screen ── */}
        {phase === 'start' && (
          <div className="w-full max-w-md animate-fade-in">
            <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md"
                style={{ backgroundColor: '#F5A800' }}
              >
                <span className="text-white font-bold text-lg">EAL</span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-3">
                EAL Secondary Proficiency Assessment
              </h1>
              <p className="text-gray-500 mb-8 leading-relaxed">
                This short assessment helps place students at the right English level.
                Answer honestly — there are no wrong answers, only better placements.
              </p>

              <button
                onClick={handleStart}
                className="w-full py-4 rounded-2xl text-white font-semibold text-lg shadow-md hover:opacity-90 active:scale-95 transition-all duration-150"
                style={{ backgroundColor: '#F5A800' }}
              >
                Start Assessment
              </button>

              <p className="text-xs text-gray-400 mt-5">
                Takes about 5–10 minutes · Ends early once your level is clear
              </p>
            </div>
          </div>
        )}

        {/* ── Question screen ── */}
        {phase === 'question' && (
          <div className="w-full max-w-2xl space-y-5">
            {/* Progress row */}
            <div className="flex items-center justify-between px-1">
              <span className="text-sm text-gray-400 font-medium">
                Question {questionIndex + 1} of {QUESTIONS.length}
              </span>
              <span className="text-sm font-semibold" style={{ color: '#2D9CDB' }}>
                Estimated: <span className="text-gray-700">{estimatedLevel}</span>
              </span>
            </div>

            {/* Confidence band */}
            <ConfidenceBar
              centerPercent={levelScore}
              widthPercent={confidenceWidth}
              isHighConfidence={isHighConfidence}
            />

            {/* Question card — key on questionIndex triggers fade-in animation on change */}
            <div key={questionIndex} className="animate-fade-in">
              <QuestionCard
                question={QUESTIONS[questionIndex]}
                selectedAnswer={selectedAnswer}
                onAnswer={handleAnswer}
              />
            </div>

            {/* Dot progress indicator */}
            <div className="flex justify-center gap-2 pt-1">
              {QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor:
                      i < questionIndex
                        ? '#7AC000'
                        : i === questionIndex
                        ? '#F5A800'
                        : '#D1D5DB',
                    transform: i === questionIndex ? 'scale(1.35)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Result screen ── */}
        {phase === 'result' && (
          <PlacementResult
            level={estimatedLevel}
            isEarlyStop={isEarlyStop}
            questionsAnswered={questionIndex + 1}
            onContinue={handleContinue}
          />
        )}
      </main>
    </div>
  );
}
