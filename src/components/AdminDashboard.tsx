import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  Printer,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import { CLASS_LABEL, CURRICULUM_LABEL, SEMESTER_LABEL } from '../config';
import { BADGE_DEFS, evaluateUnlockedBadges } from '../data/badges';
import { STUDENTS } from '../data/students';
import type { SessionResult, TeacherMeta } from '../types';
import {
  APPS_SCRIPT_SAMPLE,
  copyTableForGoogleDocs,
  exportToGoogleDocs,
  formatDateIndo,
  formatSignatureDateIndo,
  formatTodayIndo,
} from '../utils/export';
import {
  computeStudentSummary,
  fetchResultsFromWebhook,
  type StudentSummary,
} from '../utils/storage';
import { BadgeIcon } from './BadgeIcon';

interface AdminDashboardProps {
  allResults: SessionResult[];
  webhookUrl: string;
  teacherMeta: TeacherMeta;
  isSyncingSheets: boolean;
  sheetSyncNote: string | null;
  onSyncFromSheets: () => Promise<void>;
  onSaveWebhook: (url: string) => void;
  onSaveTeacherMeta: (meta: TeacherMeta) => void;
  onResetAll: () => void;
  onPlayClick: () => void;
}

type StatusFilter = 'semua' | 'sudah' | 'belum';

export function AdminDashboard({
  allResults,
  webhookUrl,
  teacherMeta,
  isSyncingSheets,
  sheetSyncNote,
  onSyncFromSheets,
  onSaveWebhook,
  onSaveTeacherMeta,
  onResetAll,
  onPlayClick,
}: AdminDashboardProps) {
  const [filter, setFilter] = useState<StatusFilter>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const [selectedStudent, setSelectedStudent] = useState<StudentSummary | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [resetStep, setResetStep] = useState<0 | 1 | 2>(0);
  const [resetConfirmText, setResetConfirmText] = useState('');

  // Local draft state for settings modal
  const [draftWebhook, setDraftWebhook] = useState(webhookUrl);
  const [draftSchool, setDraftSchool] = useState(teacherMeta.schoolName);
  const [draftTeacher, setDraftTeacher] = useState(teacherMeta.teacherName);
  const [draftNip, setDraftNip] = useState(teacherMeta.nip);
  const [testState, setTestState] = useState<{ status: 'idle' | 'testing' | 'ok' | 'err'; msg: string }>({
    status: 'idle',
    msg: '',
  });

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const summaries = useMemo(() => {
    return STUDENTS.map((s) => computeStudentSummary(s.id, s.name, allResults));
  }, [allResults]);

  const classStats = useMemo(() => {
    const completed = summaries.filter((s) => s.hasAttempted);
    const pendingCount = summaries.length - completed.length;
    const avgScores = completed
      .map((s) => s.averageScore)
      .filter((v): v is number => v !== null);
    const classAverage =
      avgScores.length > 0
        ? Math.round(avgScores.reduce((acc, v) => acc + v, 0) / avgScores.length)
        : null;

    return {
      totalStudents: summaries.length,
      completedCount: completed.length,
      pendingCount,
      classAverage,
      totalAttempts: allResults.length,
    };
  }, [summaries, allResults.length]);

  const filteredSummaries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return summaries.filter((s) => {
      if (filter === 'sudah' && !s.hasAttempted) return false;
      if (filter === 'belum' && s.hasAttempted) return false;
      if (q && !s.studentName.toLowerCase().includes(q) && String(s.studentId) !== q) {
        return false;
      }
      return true;
    });
  }, [summaries, filter, searchQuery]);

  const handleExportDocs = () => {
    onPlayClick();
    exportToGoogleDocs(summaries, teacherMeta, classStats);
    showNotice('File .doc siap diunggah dan dibuka di Google Docs!');
  };

  const handlePrint = () => {
    onPlayClick();
    window.print();
  };

  const handleCopyTable = async () => {
    onPlayClick();
    const ok = await copyTableForGoogleDocs(summaries);
    if (ok) {
      showNotice('Tabel tersalin! Buka Google Docs lalu tekan Ctrl+V.');
    } else {
      showNotice('Gagal menyalin otomatis. Gunakan tombol Ekspor .doc.');
    }
  };

  const openSettings = () => {
    onPlayClick();
    setDraftWebhook(webhookUrl);
    setDraftSchool(teacherMeta.schoolName);
    setDraftTeacher(teacherMeta.teacherName);
    setDraftNip(teacherMeta.nip);
    setTestState({ status: 'idle', msg: '' });
    setShowSettingsModal(true);
  };

  const handleTestConnection = async () => {
    onPlayClick();
    const url = draftWebhook.trim();
    if (!url) {
      setTestState({ status: 'err', msg: 'Tempelkan URL Web App terlebih dahulu.' });
      return;
    }
    setTestState({ status: 'testing', msg: 'Sedang mengecek koneksi ke Google Sheets...' });
    const res = await fetchResultsFromWebhook(url);
    if (res.ok) {
      setTestState({
        status: 'ok',
        msg: `Berhasil terhubung! Ditemukan ${res.results.length} data nilai di Google Sheets.`,
      });
    } else {
      setTestState({ status: 'err', msg: res.error || 'Gagal terhubung.' });
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayClick();
    onSaveWebhook(draftWebhook.trim());
    onSaveTeacherMeta({
      schoolName: draftSchool.trim() || 'Sekolah Dasar Negeri',
      teacherName: draftTeacher.trim() || 'Guru Kelas 5',
      nip: draftNip.trim() || 'NIP. ................................',
    });
    setShowSettingsModal(false);
    showNotice('Pengaturan sinkronisasi & kop dokumen disimpan.');
  };

  const handleCopyScript = async () => {
    onPlayClick();
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_SAMPLE);
      showNotice('Kode Google Apps Script berhasil disalin!');
    } catch {
      showNotice('Salin manual kode dari kotak di bawah.');
    }
  };

  const handleFinalReset = () => {
    if (resetConfirmText.trim().toUpperCase() !== 'HAPUS') return;
    onPlayClick();
    onResetAll();
    setResetStep(0);
    setResetConfirmText('');
    setSelectedStudent(null);
    showNotice('Semua data nilai di perangkat ini telah direset.');
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="no-print animate-pop-in fixed right-4 bottom-4 z-50 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      )}

      {/* PRINT-ONLY HEADER (Kop Dokumen Cetak / PDF) */}
      <div className="print-only mb-4 text-center">
        <h1 className="text-xl font-bold text-black">
          Rekap Nilai Matematika {CLASS_LABEL} {SEMESTER_LABEL}
        </h1>
        <p className="text-sm text-slate-800">
          {teacherMeta.schoolName} · {CURRICULUM_LABEL}
        </p>
        <div className="mt-2 flex items-center justify-between border-b border-slate-700 pb-2 text-xs text-black">
          <span>Tanggal Cetak: {formatTodayIndo()}</span>
          <span>
            Sudah Mengerjakan: {classStats.completedCount} siswa · Belum: {classStats.pendingCount} siswa · Rata-rata Kelas: {classStats.classAverage ?? '—'}
          </span>
        </div>
      </div>

      {/* Screen Header & KPIs */}
      <section className="no-print space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-indigo-700">
              Dashboard Guru · {CLASS_LABEL} {SEMESTER_LABEL}
            </p>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Rekap Nilai &amp; Progres Siswa
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {webhookUrl.trim() && (
              <button
                type="button"
                disabled={isSyncingSheets}
                onClick={() => {
                  onPlayClick();
                  onSyncFromSheets();
                }}
                className="flex min-h-[42px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-800 whitespace-nowrap transition-colors hover:bg-emerald-100 disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${isSyncingSheets ? 'animate-spin' : ''}`} />
                {isSyncingSheets ? 'Memuat...' : 'Muat dari Sheets'}
              </button>
            )}
            <button
              type="button"
              onClick={openSettings}
              className="flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50"
            >
              <Settings className="h-4 w-4" />
              Sinkronisasi &amp; Kop
            </button>
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                setResetStep(1);
                setResetConfirmText('');
              }}
              className="flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-semibold text-rose-700 whitespace-nowrap transition-colors hover:bg-rose-100"
            >
              <Trash2 className="h-4 w-4" />
              Reset Data
            </button>
          </div>
        </div>

        {sheetSyncNote && (
          <p className="text-xs font-semibold text-slate-600">
            {sheetSyncNote}
          </p>
        )}

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">Sudah Mengerjakan</p>
            <p className="mt-1 font-mono text-3xl font-bold text-emerald-700 tabular-nums">
              {classStats.completedCount}
              <span className="ml-1 text-base font-medium text-slate-400">
                / {classStats.totalStudents}
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">Belum Mengerjakan</p>
            <p className="mt-1 font-mono text-3xl font-bold text-amber-700 tabular-nums">
              {classStats.pendingCount}
              <span className="ml-1 text-base font-medium text-slate-400">siswa</span>
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">Rata-rata Kelas</p>
            <p className="mt-1 font-mono text-3xl font-bold text-sky-700 tabular-nums">
              {classStats.classAverage ?? '—'}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">Total Sesi Selesai</p>
            <p className="mt-1 font-mono text-3xl font-bold text-indigo-700 tabular-nums">
              {classStats.totalAttempts}
            </p>
          </div>
        </div>

        {/* Export & Filter Toolbar */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative min-w-[230px]">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama siswa..."
                aria-label="Cari nama siswa"
                className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Segmented Filter */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: 'semua', label: `Semua (${classStats.totalStudents})` },
                  { id: 'sudah', label: `Sudah (${classStats.completedCount})` },
                  { id: 'belum', label: `Belum (${classStats.pendingCount})` },
                ] as { id: StatusFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setFilter(tab.id);
                  }}
                  className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Export Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportDocs}
              className="flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-sky-700 sm:text-sm"
            >
              <FileText className="h-4 w-4" />
              Ekspor ke Google Docs (.doc)
            </button>
            <button
              type="button"
              onClick={handleCopyTable}
              className="flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50 sm:text-sm"
            >
              <Copy className="h-4 w-4" />
              Salin Tabel
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-50 sm:text-sm"
            >
              <Printer className="h-4 w-4" />
              Cetak / PDF
            </button>
          </div>
        </div>
      </section>

      {/* Main 39-Student Gradebook Table */}
      <section className="print-table-wrapper overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="print-table w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
                <th className="w-12 px-3 py-3 text-center">No</th>
                <th className="px-4 py-3">Nama Siswa</th>
                <th className="px-3 py-3 text-center">Status</th>
                <th className="px-3 py-3 text-center">Bab 6</th>
                <th className="px-3 py-3 text-center">Bab 7</th>
                <th className="px-3 py-3 text-center">Bab 8</th>
                <th className="px-3 py-3 text-center">Bab 9</th>
                <th className="px-3 py-3 text-center">Evaluasi</th>
                <th className="px-3 py-3 text-center">Rata-rata</th>
                <th className="px-4 py-3 text-right">Waktu Terakhir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSummaries.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-sm text-slate-500">
                    Tidak ada siswa yang cocok dengan filter atau kata kunci pencarian.
                  </td>
                </tr>
              ) : (
                filteredSummaries.map((s) => (
                  <tr
                    key={s.studentId}
                    onClick={() => {
                      onPlayClick();
                      setSelectedStudent(s);
                    }}
                    className="cursor-pointer transition-colors hover:bg-sky-50/50"
                  >
                    <td className="px-3 py-2.5 text-center font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {s.studentId}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">
                      {s.studentName}
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      {s.hasAttempted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="no-print h-3.5 w-3.5" />
                          Sudah
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                          <Clock className="no-print h-3.5 w-3.5" />
                          Belum
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono font-semibold text-slate-800 tabular-nums">
                      {s.bestScores.bab6 ?? '—'}
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono font-semibold text-slate-800 tabular-nums">
                      {s.bestScores.bab7 ?? '—'}
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono font-semibold text-slate-800 tabular-nums">
                      {s.bestScores.bab8 ?? '—'}
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono font-semibold text-slate-800 tabular-nums">
                      {s.bestScores.bab9 ?? '—'}
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono font-semibold text-indigo-700 tabular-nums">
                      {s.bestScores.campuran ?? '—'}
                    </td>
                    <td className="px-3 py-2.5 text-center font-mono font-bold text-slate-900 tabular-nums">
                      {s.averageScore ?? '—'}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {formatDateIndo(s.lastCompletedAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="no-print text-xs text-slate-500">
        Klik baris nama siswa untuk melihat riwayat pengerjaan dan lencana yang telah dibuka.
      </p>

      {/* PRINT-ONLY SIGNATURE BLOCK */}
      <div className="print-only print-page-break-avoid mt-8">
        <div className="ml-auto w-72 text-center text-sm text-black">
          <p>Mengetahui, {formatSignatureDateIndo()}</p>
          <p>Guru {CLASS_LABEL}</p>
          <div className="h-16" />
          <p className="font-bold underline">{teacherMeta.teacherName}</p>
          <p>{teacherMeta.nip}</p>
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="animate-pop-in max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-sky-700">
                  No. {selectedStudent.studentId} · {CLASS_LABEL}
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {selectedStudent.studentName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label="Tutup detail siswa"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Earned badges */}
            <div className="mt-5">
              <p className="mb-2.5 text-sm font-bold text-slate-800">
                Lencana Prestasi ({evaluateUnlockedBadges(selectedStudent).length}/{BADGE_DEFS.length})
              </p>
              <div className="flex flex-wrap gap-2.5">
                {BADGE_DEFS.map((b) => {
                  const unlocked = evaluateUnlockedBadges(selectedStudent).includes(b.id);
                  return (
                    <div
                      key={b.id}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 ${
                        unlocked
                          ? `${b.bgClass} ${b.borderClass}`
                          : 'border-dashed border-slate-200 bg-slate-50 opacity-55'
                      }`}
                    >
                      <BadgeIcon icon={b.icon} accentHex={b.accentHex} unlocked={unlocked} size={28} />
                      <span className="text-xs font-bold text-slate-800">{b.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Attempt history */}
            <div className="mt-6">
              <p className="mb-2.5 text-sm font-bold text-slate-800">
                Riwayat Pengerjaan ({selectedStudent.history.length} sesi)
              </p>
              {selectedStudent.history.length === 0 ? (
                <p className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                  Siswa ini belum mengerjakan bab mana pun.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                  {selectedStudent.history.map((h) => (
                    <div key={h.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-slate-900">{h.chapterTitle}</p>
                        <p className="text-xs text-slate-500">
                          {formatDateIndo(h.completedAt)} · {h.correctCount}/{h.totalQuestions} benar · {h.predicate}
                        </p>
                      </div>
                      <span className="font-mono text-xl font-bold text-sky-700 tabular-nums">
                        {h.score}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Webhook & Kop Dokumen Settings Modal */}
      {showSettingsModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onClick={() => setShowSettingsModal(false)}
        >
          <div
            className="animate-pop-in max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Pengaturan Sinkronisasi &amp; Kop Dokumen
                </h2>
                <p className="text-xs text-slate-500">
                  Hubungkan opsional ke Google Apps Script atau sesuaikan identitas guru pada hasil ekspor/cetak.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                aria-label="Tutup pengaturan"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSettings} className="mt-5 space-y-5">
              {/* Kop Dokumen */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Nama Sekolah (untuk kop cetak / Google Docs)
                  </label>
                  <input
                    type="text"
                    value={draftSchool}
                    onChange={(e) => setDraftSchool(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Nama Guru
                  </label>
                  <input
                    type="text"
                    value={draftTeacher}
                    onChange={(e) => setDraftTeacher(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    NIP / Identitas Guru
                  </label>
                  <input
                    type="text"
                    value={draftNip}
                    onChange={(e) => setDraftNip(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Google Apps Script Webhook */}
              <div className="space-y-3 border-t border-slate-100 pt-4">
                <label className="block text-sm font-bold text-slate-800">
                  URL Web App Google Apps Script (Sinkronisasi Antar Perangkat)
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="url"
                    value={draftWebhook}
                    onChange={(e) => {
                      setDraftWebhook(e.target.value);
                      setTestState({ status: 'idle', msg: '' });
                    }}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    className="min-h-[44px] flex-1 rounded-xl border border-slate-300 px-3.5 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleTestConnection}
                    disabled={testState.status === 'testing'}
                    className="min-h-[44px] shrink-0 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-800 whitespace-nowrap hover:bg-indigo-100 disabled:opacity-60"
                  >
                    {testState.status === 'testing' ? 'Mengecek...' : 'Tes Koneksi'}
                  </button>
                </div>

                {testState.msg && (
                  <p
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                      testState.status === 'ok'
                        ? 'bg-emerald-50 text-emerald-800'
                        : testState.status === 'err'
                        ? 'bg-rose-50 text-rose-800'
                        : 'bg-slate-50 text-slate-700'
                    }`}
                  >
                    {testState.msg}
                  </p>
                )}

                <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-slate-600">
                  <li>Buat Google Spreadsheet baru di Google Drive.</li>
                  <li>Klik menu <strong>Ekstensi</strong> → <strong>Apps Script</strong>, hapus kode lama, lalu tempel kode di bawah ini.</li>
                  <li>Klik <strong>Terapkan (Deploy)</strong> → <strong>Deployment baru</strong> → pilih jenis <strong>Aplikasi web</strong>.</li>
                  <li>Pada bagian <em>Yang memiliki akses</em>, pilih <strong>Siapa saja (Anyone)</strong>, lalu klik <strong>Terapkan</strong> dan izinkan akses.</li>
                  <li>Salin <strong>URL Aplikasi web</strong> (berakhiran <code className="font-mono">/exec</code>), lalu tempel di kolom di atas (atau kirim ke chat ini agar aktif otomatis di semua HP siswa).</li>
                </ol>

                <div className="mt-2 rounded-xl bg-slate-50 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">
                      Kode Google Apps Script (Simpan + Baca Data)
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyScript}
                      className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Salin Kode
                    </button>
                  </div>
                  <pre className="max-h-36 overflow-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
                    {APPS_SCRIPT_SAMPLE}
                  </pre>
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  <Download className="h-4 w-4" />
                  Simpan Pengaturan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Double-Confirmation Reset Data Modal */}
      {resetStep > 0 && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setResetStep(0)}
        >
          <div
            className="animate-pop-in w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {resetStep === 1 ? (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Reset Semua Data Nilai?
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Tindakan ini akan menghapus seluruh riwayat nilai ({allResults.length} sesi) dan lencana yang tersimpan di perangkat ini. Pastikan Anda sudah mengekspor laporan terlebih dahulu.
                </p>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setResetStep(0)}
                    className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      setResetStep(2);
                    }}
                    className="min-h-[44px] rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700"
                  >
                    Ya, Lanjutkan
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-rose-700">
                  Konfirmasi Terakhir
                </h2>
                <p className="text-sm text-slate-600">
                  Ketik kata <strong className="font-mono text-slate-900">HAPUS</strong> di bawah ini untuk menghapus seluruh data nilai secara permanen.
                </p>
                <input
                  type="text"
                  value={resetConfirmText}
                  onChange={(e) => setResetConfirmText(e.target.value)}
                  placeholder="Ketik HAPUS"
                  className="min-h-[46px] w-full rounded-xl border border-rose-300 px-3.5 py-2 font-mono text-sm font-bold uppercase text-slate-900 focus:border-rose-500 focus:outline-none"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setResetStep(0)}
                    className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Batal
                  </button>
                  <button
                    type="button"
                    disabled={resetConfirmText.trim().toUpperCase() !== 'HAPUS'}
                    onClick={handleFinalReset}
                    className="min-h-[44px] rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    Hapus Permanen
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
