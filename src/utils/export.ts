import { CLASS_LABEL, CURRICULUM_LABEL, SEMESTER_LABEL } from '../config';
import type { TeacherMeta } from '../types';
import type { StudentSummary } from './storage';

export function formatDateIndo(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }) + ', ' + d.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTodayIndo(): string {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatSignatureDateIndo(): string {
  return new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildTableHtml(summaries: StudentSummary[], forWord: boolean): string {
  const borderStyle = forWord ? 'border:1px solid #334155;padding:5px 7px;' : 'border:1px solid #cbd5e1;padding:6px 8px;';
  const thStyle = `${borderStyle}background-color:#e0f2fe;color:#0f172a;font-weight:bold;text-align:center;font-size:10pt;`;
  const tdBase = `${borderStyle}font-size:9.5pt;color:#0f172a;`;

  const rows = summaries
    .map((s) => {
      const b6 = s.bestScores.bab6 ?? '—';
      const b7 = s.bestScores.bab7 ?? '—';
      const b8 = s.bestScores.bab8 ?? '—';
      const b9 = s.bestScores.bab9 ?? '—';
      const ev = s.bestScores.campuran ?? '—';
      const avg = s.averageScore ?? '—';
      const status = s.hasAttempted ? 'Sudah' : 'Belum';
      const statusColor = s.hasAttempted ? '#047857' : '#b45309';

      return `
        <tr>
          <td style="${tdBase}text-align:center;">${s.studentId}</td>
          <td style="${tdBase}text-align:left;">${escapeHtml(s.studentName)}</td>
          <td style="${tdBase}text-align:center;color:${statusColor};font-weight:bold;">${status}</td>
          <td style="${tdBase}text-align:center;">${b6}</td>
          <td style="${tdBase}text-align:center;">${b7}</td>
          <td style="${tdBase}text-align:center;">${b8}</td>
          <td style="${tdBase}text-align:center;">${b9}</td>
          <td style="${tdBase}text-align:center;">${ev}</td>
          <td style="${tdBase}text-align:center;font-weight:bold;">${avg}</td>
          <td style="${tdBase}text-align:center;">${escapeHtml(formatDateIndo(s.lastCompletedAt))}</td>
        </tr>`;
    })
    .join('');

  return `
    <table style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;">
      <thead>
        <tr>
          <th style="${thStyle}width:36px;">No</th>
          <th style="${thStyle}text-align:left;">Nama Siswa</th>
          <th style="${thStyle}">Status</th>
          <th style="${thStyle}">Bab 6<br/>(Sudut)</th>
          <th style="${thStyle}">Bab 7<br/>(Bangun Datar)</th>
          <th style="${thStyle}">Bab 8<br/>(Data)</th>
          <th style="${thStyle}">Bab 9<br/>(Bilangan)</th>
          <th style="${thStyle}">Evaluasi</th>
          <th style="${thStyle}">Rata-rata</th>
          <th style="${thStyle}">Waktu Terakhir</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `;
}

export function exportToGoogleDocs(
  summaries: StudentSummary[],
  teacherMeta: TeacherMeta,
  stats: { completedCount: number; pendingCount: number; classAverage: number | null }
): void {
  const dateStr = formatSignatureDateIndo();
  const printDate = formatTodayIndo();
  const tableHtml = buildTableHtml(summaries, true);

  const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>Rekap Nilai Matematika Kelas 5 Semester 2</title>
  <style>
    @page Section1 {
      size: 29.7cm 21.0cm;
      margin: 1.5cm 1.4cm;
      mso-page-orientation: landscape;
    }
    div.Section1 { page: Section1; }
    body { font-family: Arial, sans-serif; color: #0f172a; }
    h1 { font-size: 16pt; margin: 0 0 4px 0; text-align: center; }
    h2 { font-size: 12pt; margin: 0 0 12px 0; text-align: center; font-weight: normal; color: #334155; }
    p { font-size: 10pt; margin: 2px 0; }
  </style>
</head>
<body>
  <div class="Section1">
    <h1>Rekap Nilai Matematika Kelas 5 Semester 2</h1>
    <h2>${escapeHtml(teacherMeta.schoolName)} &middot; ${CLASS_LABEL} ${SEMESTER_LABEL} &middot; ${CURRICULUM_LABEL}</h2>
    <table style="width:100%;margin-bottom:10px;border-collapse:collapse;font-size:10pt;">
      <tr>
        <td style="border:none;padding:2px 0;"><strong>Tanggal Cetak:</strong> ${escapeHtml(printDate)}</td>
        <td style="border:none;padding:2px 0;text-align:right;">
          <strong>Sudah Mengerjakan:</strong> ${stats.completedCount} siswa &nbsp;|&nbsp;
          <strong>Belum:</strong> ${stats.pendingCount} siswa &nbsp;|&nbsp;
          <strong>Rata-rata Kelas:</strong> ${stats.classAverage ?? '—'}
        </td>
      </tr>
    </table>
    ${tableHtml}
    <table style="width:100%;margin-top:28px;border-collapse:collapse;font-size:10pt;">
      <tr>
        <td style="width:65%;border:none;"></td>
        <td style="width:35%;border:none;text-align:center;">
          <p>Mengetahui, ${escapeHtml(dateStr)}</p>
          <p>Guru ${CLASS_LABEL}</p>
          <br /><br /><br />
          <p style="font-weight:bold;text-decoration:underline;">${escapeHtml(teacherMeta.teacherName)}</p>
          <p>${escapeHtml(teacherMeta.nip)}</p>
        </td>
      </tr>
    </table>
  </div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', docHtml], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const fileDate = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `Rekap-Nilai-Matematika-Kelas5-Sem2-${fileDate}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyTableForGoogleDocs(summaries: StudentSummary[]): Promise<boolean> {
  const html = buildTableHtml(summaries, false);
  const tsvHeader = ['No', 'Nama Siswa', 'Status', 'Bab 6 (Sudut)', 'Bab 7 (Bangun Datar)', 'Bab 8 (Data)', 'Bab 9 (Bilangan)', 'Evaluasi', 'Rata-rata', 'Waktu Terakhir'].join('\t');
  const tsvRows = summaries.map((s) =>
    [
      s.studentId,
      s.studentName,
      s.hasAttempted ? 'Sudah' : 'Belum',
      s.bestScores.bab6 ?? '-',
      s.bestScores.bab7 ?? '-',
      s.bestScores.bab8 ?? '-',
      s.bestScores.bab9 ?? '-',
      s.bestScores.campuran ?? '-',
      s.averageScore ?? '-',
      formatDateIndo(s.lastCompletedAt),
    ].join('\t')
  );
  const plainText = [tsvHeader, ...tsvRows].join('\n');

  try {
    if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      const item = new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([plainText], { type: 'text/plain' }),
      });
      await navigator.clipboard.write([item]);
      return true;
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(plainText);
      return true;
    }
  } catch {
    // Fallback di bawah
  }

  try {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    const range = document.createRange();
    range.selectNodeContents(temp);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
    const ok = document.execCommand('copy');
    sel?.removeAllRanges();
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}

export const APPS_SCRIPT_SAMPLE = `// Kode Penghubung Google Sheets untuk Petualangan Matematika 5
// Mendukung simpan nilai otomatis (doPost) dan tampilkan ulang di Dashboard Guru (doGet)

var SHEET_HEADERS = [
  "ID",
  "Waktu",
  "No Absen",
  "Nama Siswa",
  "Kelas",
  "Kode Bab",
  "Bab",
  "Skor",
  "Benar",
  "Salah",
  "Total Soal",
  "Predikat",
  "Durasi (dtk)"
];

function getTargetSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SHEET_HEADERS);
  }
  return sheet;
}

function doPost(e) {
  var sheet = getTargetSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.id || String(new Date().getTime()),
    data.timestamp || new Date().toISOString(),
    data.noAbsen || "",
    data.namaSiswa || "",
    data.kelas || "Kelas 5",
    data.kodeBab || "",
    data.bab || "",
    Number(data.skor || 0),
    Number(data.benar || 0),
    Number(data.salah || 0),
    Number(data.totalSoal || 0),
    data.predikat || "",
    Number(data.durasiDetik || 0)
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  var sheet = getTargetSheet();
  var values = sheet.getDataRange().getValues();
  var rows = [];

  for (var i = 1; i < values.length; i++) {
    var r = values[i];
    if (!r[3]) continue; // Lewati baris kosong (tanpa nama siswa)
    rows.push({
      id: String(r[0] || ("sheet-" + i)),
      timestamp: r[1] instanceof Date ? r[1].toISOString() : String(r[1] || ""),
      noAbsen: Number(r[2] || 0),
      namaSiswa: String(r[3] || ""),
      kelas: String(r[4] || "Kelas 5"),
      kodeBab: String(r[5] || ""),
      bab: String(r[6] || ""),
      skor: Number(r[7] || 0),
      benar: Number(r[8] || 0),
      salah: Number(r[9] || 0),
      totalSoal: Number(r[10] || 0),
      predikat: String(r[11] || ""),
      durasiDetik: Number(r[12] || 0)
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, data: rows }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
