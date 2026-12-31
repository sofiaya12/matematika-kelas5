import type { StudentSummary } from '../utils/storage';

export type BadgeId =
  | 'master-sudut'
  | 'arsitek-bangun'
  | 'ahli-data'
  | 'jawara-bilangan'
  | 'bintang-evaluasi'
  | 'penjelajah-hebat'
  | 'nilai-sempurna'
  | 'kolektor-lencana';

export interface BadgeDef {
  id: BadgeId;
  title: string;
  description: string;
  requirement: string;
  accentHex: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  icon: 'angle' | 'polygon' | 'chart' | 'number' | 'star' | 'compass' | 'crown' | 'trophy';
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'master-sudut',
    title: 'Master Sudut',
    description: 'Jago membaca busur derajat, jenis sudut, dan jarum jam.',
    requirement: 'Nilai Bab 6 > 80',
    accentHex: '#0284C7',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-200',
    textClass: 'text-sky-700',
    icon: 'angle',
  },
  {
    id: 'arsitek-bangun',
    title: 'Arsitek Bangun Datar',
    description: 'Menguasai ciri-ciri segitiga dan berbagai bangun segiempat.',
    requirement: 'Nilai Bab 7 > 80',
    accentHex: '#059669',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    textClass: 'text-emerald-700',
    icon: 'polygon',
  },
  {
    id: 'ahli-data',
    title: 'Ahli Data',
    description: 'Cermat membaca tabel frekuensi, piktogram, dan diagram batang.',
    requirement: 'Nilai Bab 8 > 80',
    accentHex: '#D97706',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    textClass: 'text-amber-700',
    icon: 'chart',
  },
  {
    id: 'jawara-bilangan',
    title: 'Jawara Bilangan',
    description: 'Mahir bilangan cacah besar hingga 1.000.000 dan soal cerita.',
    requirement: 'Nilai Bab 9 > 80',
    accentHex: '#E11D48',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-200',
    textClass: 'text-rose-700',
    icon: 'number',
  },
  {
    id: 'bintang-evaluasi',
    title: 'Bintang Evaluasi',
    description: 'Berhasil menaklukkan tantangan campuran Semester 2.',
    requirement: 'Nilai Evaluasi > 80',
    accentHex: '#4338CA',
    bgClass: 'bg-indigo-50',
    borderClass: 'border-indigo-200',
    textClass: 'text-indigo-700',
    icon: 'star',
  },
  {
    id: 'penjelajah-hebat',
    title: 'Penjelajah Hebat',
    description: 'Menyelesaikan keempat bab materi Matematika Semester 2.',
    requirement: 'Tuntas Bab 6, 7, 8 & 9',
    accentHex: '#0D9488',
    bgClass: 'bg-teal-50',
    borderClass: 'border-teal-200',
    textClass: 'text-teal-700',
    icon: 'compass',
  },
  {
    id: 'nilai-sempurna',
    title: 'Nilai Sempurna',
    description: 'Meraih skor sempurna 100 pada salah satu bab atau evaluasi.',
    requirement: 'Skor 100 di 1 sesi',
    accentHex: '#CA8A04',
    bgClass: 'bg-yellow-50',
    borderClass: 'border-yellow-200',
    textClass: 'text-yellow-700',
    icon: 'crown',
  },
  {
    id: 'kolektor-lencana',
    title: 'Kolektor Lencana',
    description: 'Bukti konsistensi belajar luar biasa di Kelas 5!',
    requirement: 'Buka 4 lencana lain',
    accentHex: '#7C3AED',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-200',
    textClass: 'text-violet-700',
    icon: 'trophy',
  },
];

export function evaluateUnlockedBadges(summary: StudentSummary): BadgeId[] {
  const unlocked = new Set<BadgeId>();
  const { bestScores } = summary;

  if ((bestScores.bab6 ?? 0) > 80) unlocked.add('master-sudut');
  if ((bestScores.bab7 ?? 0) > 80) unlocked.add('arsitek-bangun');
  if ((bestScores.bab8 ?? 0) > 80) unlocked.add('ahli-data');
  if ((bestScores.bab9 ?? 0) > 80) unlocked.add('jawara-bilangan');
  if ((bestScores.campuran ?? 0) > 80) unlocked.add('bintang-evaluasi');

  if (
    bestScores.bab6 !== undefined &&
    bestScores.bab7 !== undefined &&
    bestScores.bab8 !== undefined &&
    bestScores.bab9 !== undefined
  ) {
    unlocked.add('penjelajah-hebat');
  }

  const anyPerfect = Object.values(bestScores).some((score) => score === 100);
  if (anyPerfect) unlocked.add('nilai-sempurna');

  if (unlocked.size >= 4) unlocked.add('kolektor-lencana');

  return BADGE_DEFS.filter((b) => unlocked.has(b.id)).map((b) => b.id);
}

export function getBadgeById(id: BadgeId): BadgeDef {
  return BADGE_DEFS.find((b) => b.id === id)!;
}
