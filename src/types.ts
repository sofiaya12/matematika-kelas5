export type ChapterId = 'bab6' | 'bab7' | 'bab8' | 'bab9' | 'campuran';

export type QuestionType = 'mc' | 'input';

export interface ChapterMeta {
  id: ChapterId;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  buttonBg: string;
  buttonHover: string;
  questionCount: number;
}

export type AngleKind = 'lancip' | 'siku' | 'tumpul' | 'lurus';

export type PolygonKind =
  | 'segitiga-sama-sisi'
  | 'segitiga-sama-kaki'
  | 'segitiga-sembarang'
  | 'segitiga-siku-siku'
  | 'persegi'
  | 'persegi-panjang'
  | 'jajargenjang'
  | 'belah-ketupat'
  | 'layang-layang'
  | 'trapesium-siku'
  | 'trapesium-sama-kaki';

export type VisualSpec =
  | {
      kind: 'protractor';
      degrees: number;
      showLabel?: boolean;
      highlightSide?: 'right' | 'left';
      caption?: string;
    }
  | {
      kind: 'angle';
      degrees: number;
      angleType?: AngleKind;
      label?: string;
      vertexName?: string;
      rayA?: string;
      rayB?: string;
    }
  | {
      kind: 'clock';
      hour: number;
      minute: number;
      showArc?: boolean;
      caption?: string;
    }
  | {
      kind: 'polygon';
      shape: PolygonKind;
      labels?: string[];
      showTicks?: boolean;
      showRightAngles?: boolean;
      showParallel?: boolean;
      showDiagonals?: boolean;
      caption?: string;
    }
  | {
      kind: 'bar-chart';
      title: string;
      yLabel: string;
      unit: string;
      maxY?: number;
      stepY?: number;
      showValues?: boolean;
      data: { label: string; value: number; color?: string }[];
    }
  | {
      kind: 'pictogram';
      title: string;
      symbolType: 'book' | 'apple' | 'star' | 'ball' | 'flower';
      unitPerSymbol: number;
      symbolLabel: string;
      rows: { label: string; count: number; half?: boolean }[];
    }
  | {
      kind: 'freq-table';
      title: string;
      colHeaders: [string, string];
      rows: { label: string; value: string }[];
    }
  | {
      kind: 'place-value';
      digits: [string, string, string, string, string, string]; // Ratus Ribuan .. Satuan
      highlightIndex?: number; // 0..5
      caption?: string;
    }
  | {
      kind: 'compare-cards';
      cards: string[];
      mode: 'compare' | 'order' | 'pattern' | 'single';
      highlightIndex?: number;
      caption?: string;
    }
  | {
      kind: 'word-story';
      title: string;
      items: { label: string; value: string; tone?: 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo' }[];
      note?: string;
    };

export interface Question {
  id: string;
  chapter: Exclude<ChapterId, 'campuran'>;
  type: QuestionType;
  prompt: string;
  visual: VisualSpec;
  options?: string[];
  /** Indeks jawaban benar (pilihan ganda) atau jawaban string canonical (isian singkat) */
  correctAnswer: string;
  /** Variasi jawaban isian yang juga dianggap benar (tanpa spasi/titik ribuan) */
  acceptedAnswers?: string[];
  /** Petunjuk satuan atau format untuk isian singkat */
  inputHint?: string;
  inputSuffix?: string;
  inputMode?: 'numeric' | 'text';
  explanation: string;
}

export interface AnswerRecord {
  questionId: string;
  chapter: Exclude<ChapterId, 'campuran'>;
  prompt: string;
  studentAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
  visual: VisualSpec;
}

export interface SessionResult {
  id: string;
  studentId: number;
  studentName: string;
  className: string;
  chapter: ChapterId;
  chapterTitle: string;
  score: number; // 0..100
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  predicate: string;
  stars: number; // 1..5
  completedAt: string; // ISO timestamp
  durationSec: number;
  answers: AnswerRecord[];
  synced?: boolean;
}

export interface Student {
  id: number;
  name: string;
}

export interface TeacherMeta {
  schoolName: string;
  teacherName: string;
  nip: string;
}

export type AppView =
  | { name: 'login' }
  | { name: 'hub'; student: Student }
  | { name: 'quiz'; student: Student; chapter: ChapterId }
  | { name: 'result'; student: Student; result: SessionResult }
  | { name: 'admin' };
