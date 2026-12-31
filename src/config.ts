/**
 * Pengaturan utama aplikasi Petualangan Matematika 5.
 * Ubah nilai ADMIN_PIN di bawah ini jika ingin mengganti kata sandi guru.
 */
export const ADMIN_PIN = 'guru5';

/**
 * URL Web App Google Apps Script bawaan (opsional).
 * Tempelkan URL Web App yang berakhiran /exec di dalam tanda kutip di bawah ini
 * agar HP siswa & laptop guru di semua perangkat otomatis terhubung ke Google Sheets.
 */
export const DEFAULT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxQZO0gqSOOarD3KlB6wZytnZnIA7FNJV9swoHg09uQw9WXribK8LoCybfzDyvRqevL/exec';

export const APP_TITLE = 'Petualangan Matematika 5';
export const CLASS_LABEL = 'Kelas 5';
export const SEMESTER_LABEL = 'Semester 2';
export const CURRICULUM_LABEL = 'Kurikulum Merdeka';

// Identitas default pada kop dokumen cetak / ekspor Google Docs
export const DEFAULT_TEACHER_NAME = 'Siti Rahmah, S.Pd.';
export const DEFAULT_SCHOOL_NAME = 'Sekolah Dasar Negeri';
export const DEFAULT_NIP = 'NIP. ................................';

// Kunci penyimpanan lokal (localStorage)
export const STORAGE_KEYS = {
  RECORDS: 'pm5_hasil_siswa_v1',
  WEBHOOK_URL: 'pm5_webhook_url_v1',
  TEACHER_META: 'pm5_info_guru_v1',
  MUTED: 'pm5_audio_muted_v1',
  BGM_ENABLED: 'pm5_bgm_enabled_v1',
} as const;
