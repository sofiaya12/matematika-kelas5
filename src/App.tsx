/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { LogOut, Music, Volume2, VolumeX } from 'lucide-react';
import { APP_TITLE, CLASS_LABEL, SEMESTER_LABEL } from './config';
import { evaluateUnlockedBadges, type BadgeId } from './data/badges';
import { AdminDashboard } from './components/AdminDashboard';
import { ChapterHub } from './components/ChapterHub';
import { LoginView } from './components/LoginView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import type { AppView, ChapterId, SessionResult, Student, TeacherMeta } from './types';
import {
  playBadgeUnlockSound,
  playClickSound,
  playCorrectSound,
  playFinishSound,
  playWrongSound,
  startBackgroundMusic,
  stopBackgroundMusic,
} from './utils/sound';
import {
  addResult,
  clearAllResults,
  computeStudentSummary,
  fetchResultsFromWebhook,
  loadBgmEnabled,
  loadMuted,
  loadResults,
  loadTeacherMeta,
  loadWebhookUrl,
  mergeResults,
  saveBgmEnabled,
  saveMuted,
  saveResults,
  saveTeacherMeta,
  saveWebhookUrl,
  sendResultToWebhook,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState<AppView>({ name: 'login' });
  const [allResults, setAllResults] = useState<SessionResult[]>(() => loadResults());
  const [webhookUrl, setWebhookUrl] = useState<string>(() => loadWebhookUrl());
  const [teacherMeta, setTeacherMeta] = useState<TeacherMeta>(() => loadTeacherMeta());

  const [sfxMuted, setSfxMuted] = useState<boolean>(() => loadMuted());
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => loadBgmEnabled());
  const [newBadges, setNewBadges] = useState<BadgeId[]>([]);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [isSyncingSheets, setIsSyncingSheets] = useState(false);
  const [sheetSyncNote, setSheetSyncNote] = useState<string | null>(null);

  const syncFromSheets = useCallback(async (urlOverride?: string) => {
    const activeUrl = (urlOverride ?? webhookUrl).trim();
    if (!activeUrl) {
      setSheetSyncNote(null);
      return;
    }
    setIsSyncingSheets(true);
    setSheetSyncNote('Memuat data nilai dari Google Sheets...');
    const res = await fetchResultsFromWebhook(activeUrl);
    if (res.ok) {
      setAllResults((prev) => {
        const merged = mergeResults(prev, res.results);
        saveResults(merged);
        return merged;
      });
      const timeLabel = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setSheetSyncNote(`Tersinkronisasi dengan Google Sheets (${res.results.length} data · ${timeLabel})`);
    } else {
      setSheetSyncNote(res.error || 'Belum bisa memuat data dari Google Sheets.');
    }
    setIsSyncingSheets(false);
  }, [webhookUrl]);

  // Sync background music state cleanly
  useEffect(() => {
    if (bgmEnabled && view.name !== 'admin') {
      startBackgroundMusic();
    } else {
      stopBackgroundMusic();
    }
    return () => {
      stopBackgroundMusic();
    };
  }, [bgmEnabled, view.name]);

  const handlePlayClick = useCallback(() => {
    // Jika musik latar diaktifkan dari penyimpanan tapi autoplay sempat tertahan, aktifkan saat interaksi
    if (bgmEnabled && view.name !== 'admin') {
      startBackgroundMusic();
    }
    playClickSound(sfxMuted);
  }, [sfxMuted, bgmEnabled, view.name]);

  const handleToggleSfx = () => {
    const next = !sfxMuted;
    setSfxMuted(next);
    saveMuted(next);
    if (!next) playClickSound(false);
  };

  const handleToggleBgm = () => {
    const next = !bgmEnabled;
    setBgmEnabled(next);
    saveBgmEnabled(next);
    playClickSound(sfxMuted);
    if (next) {
      startBackgroundMusic();
    } else {
      stopBackgroundMusic();
    }
  };

  const handleStudentLogin = (student: Student) => {
    setView({ name: 'hub', student });
    setNewBadges([]);
    if (webhookUrl.trim()) {
      syncFromSheets(webhookUrl);
    }
  };

  const handleAdminLogin = () => {
    setView({ name: 'admin' });
    if (webhookUrl.trim()) {
      syncFromSheets(webhookUrl);
    }
  };

  const handleStartChapter = (student: Student, chapter: ChapterId) => {
    setNewBadges([]);
    setSyncStatus('idle');
    setView({ name: 'quiz', student, chapter });
  };

  const handleQuizComplete = async (student: Student, result: SessionResult) => {
    // Cek lencana yang sebelumnya belum terbuka
    const prevSummary = computeStudentSummary(student.id, student.name, allResults);
    const prevBadges = new Set(evaluateUnlockedBadges(prevSummary));

    const updatedResults = addResult(result);
    setAllResults(updatedResults);

    const nextSummary = computeStudentSummary(student.id, student.name, updatedResults);
    const nextBadges = evaluateUnlockedBadges(nextSummary);
    const unlockedNow = nextBadges.filter((id) => !prevBadges.has(id));
    setNewBadges(unlockedNow);

    // Mainkan efek suara selesai & lencana baru
    playFinishSound(sfxMuted, result.score >= 80);
    if (unlockedNow.length > 0) {
      setTimeout(() => playBadgeUnlockSound(sfxMuted), 360);
    }

    setView({ name: 'result', student, result });

    // Sinkronisasi opsional ke Google Apps Script Webhook
    if (webhookUrl.trim()) {
      setSyncStatus('sending');
      const status = await sendResultToWebhook(webhookUrl, result);
      if (status === 'sent') setSyncStatus('sent');
      else if (status === 'error') setSyncStatus('error');
      else setSyncStatus('idle');
    } else {
      setSyncStatus('idle');
    }
  };

  const handleSaveWebhook = (url: string) => {
    setWebhookUrl(url);
    saveWebhookUrl(url);
    if (url.trim()) {
      syncFromSheets(url.trim());
    } else {
      setSheetSyncNote(null);
    }
  };

  const handleSaveTeacherMeta = (meta: TeacherMeta) => {
    setTeacherMeta(meta);
    saveTeacherMeta(meta);
  };

  const handleResetAll = () => {
    clearAllResults();
    setAllResults([]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9FF]">
      {/* Clean 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => {
              handlePlayClick();
              if (view.name === 'hub' || view.name === 'result') {
                setView({ name: 'hub', student: view.student });
              } else if (view.name === 'admin') {
                setView({ name: 'admin' });
              } else {
                setView({ name: 'login' });
              }
            }}
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors"
          >
            {APP_TITLE}
          </button>

          {/* Zone 2: Audio Controls (SFX & BGM) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleBgm}
              aria-pressed={bgmEnabled}
              title={bgmEnabled ? 'Matikan musik latar ceria' : 'Nyalakan musik latar ceria'}
              className={`flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                bgmEnabled
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Music className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {bgmEnabled ? 'Musik Nyala' : 'Musik Mati'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleSfx}
              aria-pressed={!sfxMuted}
              title={sfxMuted ? 'Nyalakan efek suara' : 'Matikan efek suara'}
              className={`flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                !sfxMuted
                  ? 'border-sky-200 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
              }`}
            >
              {sfxMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">
                {sfxMuted ? 'Suara Mati' : 'Suara'}
              </span>
            </button>

            {/* Zone 3: Single Primary Navigation Exit */}
            {view.name !== 'login' && (
              <button
                type="button"
                onClick={() => {
                  handlePlayClick();
                  setView({ name: 'login' });
                }}
                className="ml-1 flex min-h-[38px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-slate-800"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Keluar</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view.name === 'login' && (
          <LoginView
            onStudentLogin={handleStudentLogin}
            onAdminLogin={handleAdminLogin}
            onPlayClick={handlePlayClick}
          />
        )}

        {view.name === 'hub' && (
          <ChapterHub
            student={view.student}
            allResults={allResults}
            onStartChapter={(ch) => handleStartChapter(view.student, ch)}
            onPlayClick={handlePlayClick}
          />
        )}

        {view.name === 'quiz' && (
          <QuizView
            student={view.student}
            chapter={view.chapter}
            onExit={() => setView({ name: 'hub', student: view.student })}
            onComplete={(res) => handleQuizComplete(view.student, res)}
            onPlayClick={handlePlayClick}
            onPlayCorrect={() => playCorrectSound(sfxMuted)}
            onPlayWrong={() => playWrongSound(sfxMuted)}
          />
        )}

        {view.name === 'result' && (
          <ResultView
            result={view.result}
            newlyUnlockedBadges={newBadges}
            syncStatus={syncStatus}
            onReplay={() => handleStartChapter(view.student, view.result.chapter)}
            onChooseChapter={() => setView({ name: 'hub', student: view.student })}
            onPlayClick={handlePlayClick}
          />
        )}

        {view.name === 'admin' && (
          <AdminDashboard
            allResults={allResults}
            webhookUrl={webhookUrl}
            teacherMeta={teacherMeta}
            isSyncingSheets={isSyncingSheets}
            sheetSyncNote={sheetSyncNote}
            onSyncFromSheets={() => syncFromSheets()}
            onSaveWebhook={handleSaveWebhook}
            onSaveTeacherMeta={handleSaveTeacherMeta}
            onResetAll={handleResetAll}
            onPlayClick={handlePlayClick}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200/70 bg-white py-4 text-center text-xs text-slate-500">
        {APP_TITLE} · Matematika {CLASS_LABEL} SD · {SEMESTER_LABEL} Kurikulum Merdeka
      </footer>
    </div>
  );
}
