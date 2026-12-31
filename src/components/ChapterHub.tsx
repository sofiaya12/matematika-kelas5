import { useState } from 'react';
import { Award, CheckCircle2, ChevronDown, ChevronUp, Lock, Play, RotateCcw } from 'lucide-react';
import { CLASS_LABEL, SEMESTER_LABEL } from '../config';
import { BADGE_DEFS, evaluateUnlockedBadges } from '../data/badges';
import { CHAPTERS } from '../data/questions';
import type { ChapterId, SessionResult, Student } from '../types';
import { computeStudentSummary } from '../utils/storage';
import { BadgeIcon } from './BadgeIcon';

interface ChapterHubProps {
  student: Student;
  allResults: SessionResult[];
  onStartChapter: (chapter: ChapterId) => void;
  onPlayClick: () => void;
}

function ChapterEmblem({ id, accentHex }: { id: ChapterId; accentHex: string }) {
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <rect width="48" height="48" rx="14" fill={`${accentHex}18`} />
      {id === 'bab6' && (
        <g stroke={accentHex} strokeWidth="2.8" strokeLinecap="round">
          <path d="M12 34 H36" />
          <path d="M12 34 L31 14" />
          <path d="M22 34 A10 10 0 0 0 18.5 26.8" fill="none" strokeWidth="2.4" />
        </g>
      )}
      {id === 'bab7' && (
        <g stroke={accentHex} strokeWidth="2.6" strokeLinejoin="round">
          <polygon points="24,11 37,35 11,35" fill={`${accentHex}24`} />
        </g>
      )}
      {id === 'bab8' && (
        <g fill={accentHex}>
          <rect x="12" y="25" width="6" height="11" rx="2" opacity="0.7" />
          <rect x="21" y="14" width="6" height="22" rx="2" />
          <rect x="30" y="20" width="6" height="16" rx="2" opacity="0.85" />
        </g>
      )}
      {id === 'bab9' && (
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fontWeight="700"
          fill={accentHex}
        >
          10⁶
        </text>
      )}
      {id === 'campuran' && (
        <polygon
          points="24,11 27.6,18.4 35.8,19.6 29.9,25.4 31.3,33.5 24,29.7 16.7,33.5 18.1,25.4 12.2,19.6 20.4,18.4"
          fill={`${accentHex}28`}
          stroke={accentHex}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function ChapterHub({ student, allResults, onStartChapter, onPlayClick }: ChapterHubProps) {
  const [showAllBadges, setShowAllBadges] = useState(true);
  const summary = computeStudentSummary(student.id, student.name, allResults);
  const unlockedIds = evaluateUnlockedBadges(summary);
  const unlockedSet = new Set(unlockedIds);

  const completedCoreCount = (['bab6', 'bab7', 'bab8', 'bab9'] as ChapterId[]).filter(
    (ch) => summary.bestScores[ch] !== undefined
  ).length;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Student Greeting & Summary */}
      <section className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-sky-700">
            Profil Pemain · {CLASS_LABEL} · {SEMESTER_LABEL}
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Halo, {student.name}!
          </h1>
          <p className="text-sm text-slate-600">
            Pilih bab di bawah untuk mulai bermain. Raih nilai di atas 80 untuk membuka lencana spesial!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Bab Tuntas</p>
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {completedCoreCount}/4
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Rata-rata</p>
            <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
              {summary.averageScore ?? '—'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Lencana</p>
            <p className="font-mono text-2xl font-bold text-amber-600 tabular-nums">
              {unlockedIds.length}/{BADGE_DEFS.length}
            </p>
          </div>
        </div>
      </section>

      {/* Koleksi Lencana & Prestasi Profil Siswa */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-amber-600" />
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Koleksi Lencana &amp; Prestasi
              </h2>
              <p className="text-xs text-slate-500">
                {unlockedIds.length} dari {BADGE_DEFS.length} lencana telah dibuka
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onPlayClick();
              setShowAllBadges((v) => !v);
            }}
            className="flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap"
          >
            {showAllBadges ? 'Sembunyikan' : 'Tampilkan'}
            {showAllBadges ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {showAllBadges && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BADGE_DEFS.map((badge) => {
              const unlocked = unlockedSet.has(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 transition-colors ${
                    unlocked
                      ? `${badge.bgClass} ${badge.borderClass}`
                      : 'border-dashed border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <BadgeIcon
                    icon={badge.icon}
                    accentHex={badge.accentHex}
                    unlocked={unlocked}
                    size={44}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <p
                        className={`truncate text-sm font-bold ${
                          unlocked ? 'text-slate-900' : 'text-slate-500'
                        }`}
                      >
                        {badge.title}
                      </p>
                      {unlocked ? (
                        <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${badge.textClass}`} aria-label="Terbuka" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-label="Terkunci" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-slate-600">
                      {unlocked ? badge.description : badge.requirement}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Pilih Bab & Mode Campuran */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Pilih Materi Permainan
          </h2>
          <p className="text-sm text-slate-500">
            Soal diacak setiap kali kamu mulai bermain
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CHAPTERS.map((ch) => {
            const best = summary.bestScores[ch.id];
            const isMixed = ch.id === 'campuran';
            return (
              <article
                key={ch.id}
                className={`flex flex-col justify-between gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-transform hover:-translate-y-0.5 ${
                  isMixed ? 'md:col-span-2 md:flex-row md:items-center' : ''
                }`}
              >
                <div className={`flex items-start gap-4 ${isMixed ? 'md:flex-1' : ''}`}>
                  <ChapterEmblem id={ch.id} accentHex={ch.accentHex} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-slate-500">
                      <span className={ch.accentText}>{ch.shortLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.questionCount} soal</span>
                      {best !== undefined && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono font-bold text-emerald-700 tabular-nums">
                            Terbaik: {best}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {ch.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {ch.description}
                    </p>
                  </div>
                </div>

                <div className={`flex items-center justify-end gap-3 ${isMixed ? 'md:shrink-0' : 'border-t border-slate-100 pt-4'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      onStartChapter(ch.id);
                    }}
                    className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap shadow-sm transition-colors ${ch.buttonBg} ${ch.buttonHover} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      isMixed ? 'w-full md:w-auto' : 'w-full'
                    }`}
                  >
                    {best !== undefined ? (
                      <>
                        <RotateCcw className="h-4 w-4" />
                        Main Lagi
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        Mulai Bermain
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
