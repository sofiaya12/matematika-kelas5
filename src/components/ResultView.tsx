import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Grid,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import { getBadgeById, type BadgeId } from '../data/badges';
import type { SessionResult } from '../types';
import { BadgeIcon } from './BadgeIcon';
import { ConfettiBurst } from './ConfettiBurst';
import { MathVisual } from './MathVisual';

interface ResultViewProps {
  result: SessionResult;
  newlyUnlockedBadges: BadgeId[];
  syncStatus: 'idle' | 'sending' | 'sent' | 'error';
  onReplay: () => void;
  onChooseChapter: () => void;
  onPlayClick: () => void;
}

export function ResultView({
  result,
  newlyUnlockedBadges,
  syncStatus,
  onReplay,
  onChooseChapter,
  onPlayClick,
}: ResultViewProps) {
  const [showReview, setShowReview] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    if (result.score >= 70 || newlyUnlockedBadges.length > 0) {
      setConfettiKey(1);
    }
  }, [result.score, newlyUnlockedBadges.length]);

  const mins = Math.floor(result.durationSec / 60);
  const secs = result.durationSec % 60;
  const durationText = mins > 0 ? `${mins} mnt ${secs} dtk` : `${secs} detik`;

  const scoreTone =
    result.score >= 80
      ? 'text-emerald-700'
      : result.score >= 60
      ? 'text-sky-700'
      : 'text-amber-700';

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-6 sm:px-6 sm:py-10">
      <ConfettiBurst triggerKey={confettiKey} count={36} />

      {/* Main Result Card */}
      <section className="animate-pop-in rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <p className="text-sm font-semibold text-slate-500">
          {result.className} · {result.chapterTitle}
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-4xl">
          {result.predicate}
        </h1>
        <p className="mt-1 text-base font-semibold text-slate-700">
          {result.studentName}
        </p>

        {/* Stars */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          aria-label={`Meraih ${result.stars} dari 5 bintang`}
        >
          {Array.from({ length: 5 }, (_, i) => {
            const filled = i < result.stars;
            return (
              <Star
                key={i}
                className={`h-8 w-8 sm:h-10 sm:w-10 ${
                  filled
                    ? 'fill-amber-400 text-amber-500'
                    : 'fill-slate-100 text-slate-300'
                }`}
              />
            );
          })}
        </div>

        {/* Big Score & Breakdown */}
        <div className="mt-6 flex flex-col items-center justify-center gap-6 border-y border-slate-100 py-6 sm:flex-row sm:gap-12">
          <div>
            <p className="text-xs font-semibold text-slate-500">Skor Akhir</p>
            <p className={`font-mono text-6xl font-bold tabular-nums sm:text-7xl ${scoreTone}`}>
              {result.score}
            </p>
            <p className="text-xs text-slate-400">skala 0–100</p>
          </div>

          <div className="grid grid-cols-3 gap-6 text-center sm:text-left">
            <div>
              <p className="text-xs font-medium text-slate-500">Benar</p>
              <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                {result.correctCount}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Salah</p>
              <p className="font-mono text-2xl font-bold text-rose-600 tabular-nums">
                {result.wrongCount}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Waktu</p>
              <p className="font-mono text-lg font-bold text-slate-800 tabular-nums sm:text-xl">
                {durationText}
              </p>
            </div>
          </div>
        </div>

        {/* Newly Unlocked Badges Celebration */}
        {newlyUnlockedBadges.length > 0 && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-left">
            <div className="mb-3 flex items-center gap-2 text-amber-800">
              <Award className="h-5 w-5" />
              <p className="font-display text-lg font-bold">
                Lencana Baru Terbuka!
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {newlyUnlockedBadges.map((id) => {
                const badge = getBadgeById(id);
                return (
                  <div
                    key={id}
                    className="flex items-center gap-3 rounded-xl border border-amber-200/80 bg-white p-3"
                  >
                    <BadgeIcon
                      icon={badge.icon}
                      accentHex={badge.accentHex}
                      unlocked={true}
                      size={46}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-slate-900">
                        {badge.title}
                      </p>
                      <p className="text-xs text-slate-600">{badge.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Optional Webhook Sync Info */}
        {syncStatus !== 'idle' && (
          <p className="mt-4 text-xs font-medium text-slate-500">
            {syncStatus === 'sending' && 'Menyimpan hasil ke Google Sheets guru...'}
            {syncStatus === 'sent' && 'Hasil juga telah dikirim ke Google Sheets guru.'}
            {syncStatus === 'error' && 'Tersimpan di perangkat ini (sinkronisasi online belum terjangkau).'}
          </p>
        )}

        {/* Actions */}
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onReplay();
            }}
            className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-sky-700"
          >
            <RotateCcw className="h-4 w-4" />
            Main Lagi
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              onChooseChapter();
            }}
            className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50"
          >
            <Grid className="h-4 w-4" />
            Pilih Bab Lain &amp; Lencana
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              setShowReview((v) => !v);
            }}
            className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-100"
          >
            {showReview ? 'Tutup Ulasan' : 'Ulas Jawaban'}
            {showReview ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </section>

      {/* Answer Review List */}
      {showReview && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Ulasan Jawaban ({result.totalQuestions} soal)
          </h2>

          <div className="space-y-3">
            {result.answers.map((ans, idx) => (
              <article
                key={`${ans.questionId}-${idx}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-500">
                      Soal {idx + 1} · {ans.isCorrect ? 'Benar' : 'Salah'}
                    </p>
                    <h3 className="text-base font-bold text-slate-900">{ans.prompt}</h3>
                  </div>
                  {ans.isCorrect ? (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-label="Benar" />
                  ) : (
                    <XCircle className="h-6 w-6 shrink-0 text-rose-500" aria-label="Salah" />
                  )}
                </div>

                <div className="my-4 flex justify-center rounded-xl bg-slate-50 p-3">
                  <MathVisual visual={ans.visual} compact />
                </div>

                <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
                    <span className="block text-xs font-medium text-slate-500">Jawaban Kamu</span>
                    <span className={`font-semibold ${ans.isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {ans.studentAnswer}
                    </span>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 px-3.5 py-2.5">
                    <span className="block text-xs font-medium text-emerald-700">Kunci Jawaban</span>
                    <span className="font-semibold text-emerald-900">{ans.correctAnswer}</span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  <strong className="text-slate-800">Pembahasan:</strong> {ans.explanation}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
