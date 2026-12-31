import {
  DEFAULT_NIP,
  DEFAULT_SCHOOL_NAME,
  DEFAULT_TEACHER_NAME,
  DEFAULT_WEBHOOK_URL,
  STORAGE_KEYS,
} from '../config';
import { getPredicateAndStars } from '../data/questions';
import { STUDENTS } from '../data/students';
import type { ChapterId, SessionResult, TeacherMeta } from '../types';

export function loadResults(): SessionResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveResults(results: SessionResult[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(results));
  } catch {
    // Abaikan jika penyimpanan penuh atau diblokir
  }
}

export function addResult(result: SessionResult): SessionResult[] {
  const existing = loadResults();
  const next = [result, ...existing];
  saveResults(next);
  return next;
}

export function clearAllResults(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.RECORDS);
  } catch {
    // noop
  }
}

export function loadWebhookUrl(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.WEBHOOK_URL);
    if (saved && saved.trim()) return saved.trim();
    return DEFAULT_WEBHOOK_URL.trim();
  } catch {
    return DEFAULT_WEBHOOK_URL.trim();
  }
}

export function saveWebhookUrl(url: string): void {
  try {
    const trimmed = url.trim();
    if (trimmed) {
      localStorage.setItem(STORAGE_KEYS.WEBHOOK_URL, trimmed);
    } else {
      localStorage.removeItem(STORAGE_KEYS.WEBHOOK_URL);
    }
  } catch {
    // noop
  }
}

export function loadTeacherMeta(): TeacherMeta {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEACHER_META);
    if (!raw) {
      return {
        schoolName: DEFAULT_SCHOOL_NAME,
        teacherName: DEFAULT_TEACHER_NAME,
        nip: DEFAULT_NIP,
      };
    }
    const parsed = JSON.parse(raw) as Partial<TeacherMeta>;
    return {
      schoolName: parsed.schoolName || DEFAULT_SCHOOL_NAME,
      teacherName: parsed.teacherName || DEFAULT_TEACHER_NAME,
      nip: parsed.nip || DEFAULT_NIP,
    };
  } catch {
    return {
      schoolName: DEFAULT_SCHOOL_NAME,
      teacherName: DEFAULT_TEACHER_NAME,
      nip: DEFAULT_NIP,
    };
  }
}

export function saveTeacherMeta(meta: TeacherMeta): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TEACHER_META, JSON.stringify(meta));
  } catch {
    // noop
  }
}

export function loadMuted(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.MUTED) === '1';
  } catch {
    return false;
  }
}

export function saveMuted(muted: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEYS.MUTED, muted ? '1' : '0');
  } catch {
    // noop
  }
}

export function loadBgmEnabled(): boolean {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.BGM_ENABLED);
    return val === null ? false : val === '1';
  } catch {
    return false;
  }
}

export function saveBgmEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BGM_ENABLED, enabled ? '1' : '0');
  } catch {
    // noop
  }
}

export interface StudentSummary {
  studentId: number;
  studentName: string;
  hasAttempted: boolean;
  attemptsCount: number;
  bestScores: Partial<Record<ChapterId, number>>;
  averageScore: number | null;
  lastCompletedAt: string | null;
  history: SessionResult[];
}

export function computeStudentSummary(
  studentId: number,
  studentName: string,
  allResults: SessionResult[]
): StudentSummary {
  const history = allResults
    .filter((r) => r.studentId === studentId)
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());

  const bestScores: Partial<Record<ChapterId, number>> = {};
  for (const r of history) {
    const prev = bestScores[r.chapter];
    if (prev === undefined || r.score > prev) {
      bestScores[r.chapter] = r.score;
    }
  }

  // Rata-rata diambil dari nilai terbaik tiap bab (Bab 6–9 + Evaluasi jika dikerjakan)
  const coreChapters: ChapterId[] = ['bab6', 'bab7', 'bab8', 'bab9'];
  const coreValues = coreChapters
    .map((ch) => bestScores[ch])
    .filter((v): v is number => v !== undefined);

  let averageScore: number | null = null;
  if (coreValues.length > 0) {
    averageScore = Math.round(coreValues.reduce((s, v) => s + v, 0) / coreValues.length);
  } else if (bestScores.campuran !== undefined) {
    averageScore = bestScores.campuran;
  }

  return {
    studentId,
    studentName,
    hasAttempted: history.length > 0,
    attemptsCount: history.length,
    bestScores,
    averageScore,
    lastCompletedAt: history[0]?.completedAt ?? null,
    history,
  };
}

/**
 * Kirim hasil pengerjaan ke URL Google Apps Script Webhook (opsional).
 * Menggunakan mode no-cors karena Apps Script Web App tidak mengembalikan CORS header untuk POST.
 */
export async function sendResultToWebhook(
  url: string,
  result: SessionResult
): Promise<'sent' | 'skipped' | 'error'> {
  const trimmed = url.trim();
  if (!trimmed) return 'skipped';

  try {
    const payload = {
      id: result.id,
      timestamp: result.completedAt,
      noAbsen: result.studentId,
      namaSiswa: result.studentName,
      kelas: result.className,
      bab: result.chapterTitle,
      kodeBab: result.chapter,
      skor: result.score,
      benar: result.correctCount,
      salah: result.wrongCount,
      totalSoal: result.totalQuestions,
      predikat: result.predicate,
      durasiDetik: result.durationSec,
    };

    await fetch(trimmed, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
    return 'sent';
  } catch {
    return 'error';
  }
}

interface RemoteSheetRow {
  id?: string;
  timestamp?: string;
  noAbsen?: number;
  namaSiswa?: string;
  kelas?: string;
  kodeBab?: string;
  bab?: string;
  skor?: number;
  benar?: number;
  salah?: number;
  totalSoal?: number;
  predikat?: string;
  durasiDetik?: number;
}

const VALID_CHAPTERS = new Set<ChapterId>(['bab6', 'bab7', 'bab8', 'bab9', 'campuran']);

function resolveStudentId(row: RemoteSheetRow): number {
  const byName = STUDENTS.find(
    (s) => s.name.trim().toLowerCase() === (row.namaSiswa ?? '').trim().toLowerCase()
  );
  if (byName) return byName.id;
  if (row.noAbsen && STUDENTS.some((s) => s.id === Number(row.noAbsen))) {
    return Number(row.noAbsen);
  }
  return 0;
}

function resolveChapter(kode?: string, bab?: string): ChapterId {
  if (kode && VALID_CHAPTERS.has(kode as ChapterId)) {
    return kode as ChapterId;
  }
  const low = (bab ?? '').toLowerCase();
  if (low.includes('bab 6') || low.includes('sudut')) return 'bab6';
  if (low.includes('bab 7') || low.includes('bangun')) return 'bab7';
  if (low.includes('bab 8') || low.includes('data')) return 'bab8';
  if (low.includes('bab 9') || low.includes('bilangan')) return 'bab9';
  return 'campuran';
}

export function mergeResults(
  localResults: SessionResult[],
  remoteResults: SessionResult[]
): SessionResult[] {
  const map = new Map<string, SessionResult>();

  // Remote sebagai dasar
  for (const r of remoteResults) {
    map.set(r.id, { ...r, synced: true });
  }
  // Local menimpa jika ID sama (karena local menyimpan detail ulasan jawaban lengkap)
  for (const l of localResults) {
    map.set(l.id, l);
  }

  return Array.from(map.values()).sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );
}

/**
 * Ambil seluruh hasil siswa dari Google Sheets (via doGet Apps Script).
 */
export async function fetchResultsFromWebhook(
  url: string
): Promise<{ ok: boolean; results: SessionResult[]; error?: string }> {
  const trimmed = url.trim();
  if (!trimmed) {
    return { ok: false, results: [], error: 'URL Google Apps Script belum diisi.' };
  }

  try {
    const res = await fetch(trimmed, {
      method: 'GET',
      redirect: 'follow',
    });
    if (!res.ok) {
      return { ok: false, results: [], error: `Server merespons status ${res.status}.` };
    }
    const json = (await res.json()) as { ok?: boolean; data?: RemoteSheetRow[] } | RemoteSheetRow[];
    const rows = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];

    const results: SessionResult[] = rows
      .map((row, idx): SessionResult | null => {
        const studentId = resolveStudentId(row);
        if (!studentId || !row.namaSiswa) return null;

        const score = Math.max(0, Math.min(100, Math.round(Number(row.skor ?? 0))));
        const { predicate, stars } = getPredicateAndStars(score);
        const chapter = resolveChapter(row.kodeBab, row.bab);
        const totalQuestions = Number(row.totalSoal ?? 0) || (chapter === 'campuran' ? 16 : 12);
        const correctCount = Number(row.benar ?? Math.round((score / 100) * totalQuestions));
        const wrongCount = Number(row.salah ?? Math.max(0, totalQuestions - correctCount));

        return {
          id: row.id ? String(row.id) : `sheet-${studentId}-${chapter}-${row.timestamp ?? idx}`,
          studentId,
          studentName: String(row.namaSiswa).trim(),
          className: row.kelas ? String(row.kelas) : 'Kelas 5',
          chapter,
          chapterTitle: row.bab ? String(row.bab) : chapter.toUpperCase(),
          score,
          correctCount,
          wrongCount,
          totalQuestions,
          predicate: row.predikat ? String(row.predikat) : predicate,
          stars,
          completedAt: row.timestamp ? String(row.timestamp) : new Date().toISOString(),
          durationSec: Number(row.durasiDetik ?? 0),
          answers: [],
          synced: true,
        };
      })
      .filter((r): r is SessionResult => r !== null);

    return { ok: true, results };
  } catch {
    return {
      ok: false,
      results: [],
      error: 'Gagal terhubung ke Google Sheets. Pastikan akses Web App diset ke "Siapa saja" (Anyone).',
    };
  }
}
