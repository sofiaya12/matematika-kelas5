import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { CLASS_LABEL } from '../config';
import {
  buildSessionQuestions,
  CHAPTER_MAP,
  checkAnswer,
  getPredicateAndStars,
} from '../data/questions';
import type { AnswerRecord, ChapterId, SessionResult, Student } from '../types';
import { ConfettiBurst } from './ConfettiBurst';
import { MathVisual } from './MathVisual';

interface QuizViewProps {
  student: Student;
  chapter: ChapterId;
  onExit: () => void;
  onComplete: (result: SessionResult) => void;
  onPlayClick: () => void;
  onPlayCorrect: () => void;
  onPlayWrong: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({
  student,
  chapter,
  onExit,
  onComplete,
  onPlayClick,
  onPlayCorrect,
  onPlayWrong,
}: QuizViewProps) {
  const chapterMeta = CHAPTER_MAP[chapter];
  const questions = useMemo(() => buildSessionQuestions(chapter), [chapter]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [inputValue, setInputValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [streak, setStreak] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);
  const [wrongShakeKey, setWrongShakeKey] = useState(0);

  const startedAtRef = useRef(Date.now());
  const inputRef = useRef<HTMLInputElement>(null);

  const currentQ = questions[currentIndex];
  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const currentScore = Math.round((correctSoFar / questions.length) * 100);
  const progressPct = Math.round(
    ((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100
  );

  useEffect(() => {
    if (!submitted && currentQ?.type === 'input') {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [currentIndex, submitted, currentQ]);

  const evaluateSubmission = useCallback(
    (rawAnswer: string) => {
      if (submitted || !currentQ) return;
      const trimmed = rawAnswer.trim();
      if (!trimmed) return;

      const correct = checkAnswer(currentQ, trimmed);
      setIsCurrentCorrect(correct);
      setSubmitted(true);

      if (correct) {
        onPlayCorrect();
        setStreak((s) => s + 1);
        setConfettiKey((k) => k + 1);
      } else {
        onPlayWrong();
        setStreak(0);
        setWrongShakeKey((k) => k + 1);
      }

      const record: AnswerRecord = {
        questionId: currentQ.id,
        chapter: currentQ.chapter,
        prompt: currentQ.prompt,
        studentAnswer: trimmed,
        correctAnswer: currentQ.correctAnswer,
        isCorrect: correct,
        explanation: currentQ.explanation,
        visual: currentQ.visual,
      };
      setAnswers((prev) => [...prev, record]);
    },
    [submitted, currentQ, onPlayCorrect, onPlayWrong]
  );

  const handleNext = useCallback(() => {
    if (!submitted) return;
    onPlayClick();

    if (currentIndex + 1 >= questions.length) {
      const total = questions.length;
      const correctCount = answers.filter((a) => a.isCorrect).length;
      const wrongCount = total - correctCount;
      const score = Math.round((correctCount / total) * 100);
      const { predicate, stars } = getPredicateAndStars(score);
      const durationSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));

      const result: SessionResult = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        studentId: student.id,
        studentName: student.name,
        className: CLASS_LABEL,
        chapter,
        chapterTitle: `${chapterMeta.shortLabel}: ${chapterMeta.title}`,
        score,
        correctCount,
        wrongCount,
        totalQuestions: total,
        predicate,
        stars,
        completedAt: new Date().toISOString(),
        durationSec,
        answers,
      };
      onComplete(result);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption('');
      setInputValue('');
      setSubmitted(false);
      setIsCurrentCorrect(false);
    }
  }, [submitted, onPlayClick, currentIndex, questions.length, answers, student, chapter, chapterMeta, onComplete]);

  // Keyboard shortcuts: A-D / 1-4 for MC, Enter for next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && submitted) {
        e.preventDefault();
        handleNext();
        return;
      }
      if (!submitted && currentQ?.type === 'mc' && currentQ.options) {
        const idxMap: Record<string, number> = {
          '1': 0, a: 0, A: 0,
          '2': 1, b: 1, B: 1,
          '3': 2, c: 2, C: 2,
          '4': 3, d: 3, D: 3,
        };
        const idx = idxMap[e.key];
        if (idx !== undefined && currentQ.options[idx]) {
          const opt = currentQ.options[idx];
          setSelectedOption(opt);
          evaluateSubmission(opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, currentQ, handleNext, evaluateSubmission]);

  if (!currentQ) return null;

  const isLast = currentIndex + 1 === questions.length;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
      <ConfettiBurst triggerKey={confettiKey} count={24} />

      {/* Progress Header Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onExit();
            }}
            className="flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            Daftar Bab
          </button>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className={`font-bold ${chapterMeta.accentText}`}>
              {chapterMeta.shortLabel}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono font-semibold text-slate-700 tabular-nums">
              Soal {currentIndex + 1}/{questions.length}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono font-bold text-slate-900 tabular-nums">
              Skor {currentScore}
            </span>
            {streak >= 2 && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-semibold text-amber-600 tabular-nums">
                  {streak} beruntun
                </span>
              </>
            )}
          </div>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%`, backgroundColor: chapterMeta.accentHex }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <article
        key={`${currentQ.id}-${wrongShakeKey}`}
        className={`rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 ${
          wrongShakeKey > 0 && submitted && !isCurrentCorrect ? 'animate-shake-soft' : 'animate-pop-in'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span>
            {CHAPTER_MAP[currentQ.chapter].shortLabel} · {CHAPTER_MAP[currentQ.chapter].title}
          </span>
          <span>
            {currentQ.type === 'mc' ? 'Pilihan ganda' : 'Isian singkat'}
          </span>
        </div>

        <h2 className="font-display text-xl leading-snug font-bold text-slate-900 sm:text-2xl">
          {currentQ.prompt}
        </h2>

        {/* Interactive / Clear SVG Visual Stage */}
        <div className="my-6 flex min-h-[160px] items-center justify-center rounded-2xl bg-slate-50/80 px-3 py-5 sm:px-6">
          <MathVisual visual={currentQ.visual} />
        </div>

        {/* Answer Zone */}
        {currentQ.type === 'mc' && currentQ.options ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrectOpt = opt === currentQ.correctAnswer;

              let btnStyle =
                'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/50';
              if (submitted) {
                if (isCorrectOpt) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                } else if (isSelected && !isCorrectOpt) {
                  btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                } else {
                  btnStyle = 'border-slate-100 bg-slate-50 text-slate-400';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    onPlayClick();
                    setSelectedOption(opt);
                    evaluateSubmission(opt);
                  }}
                  className={`flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-all sm:text-base ${btnStyle} ${
                    !submitted ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                      submitted && isCorrectOpt
                        ? 'bg-emerald-600 text-white'
                        : submitted && isSelected && !isCorrectOpt
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1 leading-snug">{opt}</span>
                  {submitted && isCorrectOpt && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Jawaban benar" />
                  )}
                  {submitted && isSelected && !isCorrectOpt && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-500" aria-label="Jawaban salah" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onPlayClick();
              evaluateSubmission(inputValue);
            }}
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label htmlFor="short-answer-input" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Jawabanmu
              </label>
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  id="short-answer-input"
                  type="text"
                  inputMode={currentQ.inputMode === 'numeric' ? 'numeric' : 'text'}
                  disabled={submitted}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={currentQ.inputHint ?? 'Ketik jawabanmu di sini...'}
                  className={`min-h-[52px] flex-1 rounded-xl border-2 px-4 py-3 font-mono text-lg font-bold text-slate-900 placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 focus:outline-none ${
                    submitted
                      ? isCurrentCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                        : 'border-rose-400 bg-rose-50 text-rose-900'
                      : 'border-slate-300 bg-white focus:border-sky-500'
                  }`}
                />
                {currentQ.inputSuffix && (
                  <span className="shrink-0 text-base font-bold text-slate-600">
                    {currentQ.inputSuffix}
                  </span>
                )}
              </div>
              {currentQ.inputHint && !submitted && (
                <p className="mt-1.5 text-xs text-slate-500">{currentQ.inputHint}</p>
              )}
            </div>

            {!submitted && (
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="min-h-[52px] rounded-xl bg-sky-600 px-6 py-3 text-base font-bold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Periksa Jawaban
              </button>
            )}
          </form>
        )}

        {/* Instant Explanation Feedback */}
        {submitted && (
          <div
            role="status"
            className={`animate-pop-in mt-6 flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:p-5 ${
              isCurrentCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3">
              {isCurrentCorrect ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              )}
              <div className="space-y-1">
                <p className="font-display text-lg font-bold">
                  {isCurrentCorrect ? 'Hebat, jawabanmu benar!' : 'Belum tepat, yuk pelajari!'}
                </p>
                {!isCurrentCorrect && (
                  <p className="text-sm font-semibold">
                    Jawaban yang benar:{' '}
                    <span className="font-mono underline decoration-2">
                      {currentQ.correctAnswer}
                      {currentQ.inputSuffix ? ` ${currentQ.inputSuffix}` : ''}
                    </span>
                  </p>
                )}
                <p className="text-sm leading-relaxed opacity-90">
                  {currentQ.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-slate-800"
            >
              {isLast ? 'Lihat Hasil' : 'Soal Berikutnya'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
