import type { ChapterId, ChapterMeta, Question } from '../types';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'bab6',
    shortLabel: 'Bab 6',
    title: 'Sudut',
    subtitle: 'Jenis sudut, busur derajat & jam dinding',
    description: 'Kenali sudut lancip, siku-siku, tumpul, dan lurus, lalu baca besar sudut pada busur derajat serta jarum jam.',
    accentHex: '#0284C7',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
    buttonBg: 'bg-sky-600',
    buttonHover: 'hover:bg-sky-700',
    questionCount: 12,
  },
  {
    id: 'bab7',
    shortLabel: 'Bab 7',
    title: 'Membandingkan Ciri-Ciri Bangun Datar',
    subtitle: 'Segitiga & segiempat beserta sifatnya',
    description: 'Amati panjang sisi, sudut siku-siku, dan sisi sejajar pada berbagai segitiga serta bangun segiempat.',
    accentHex: '#059669',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
    buttonBg: 'bg-emerald-600',
    buttonHover: 'hover:bg-emerald-700',
    questionCount: 12,
  },
  {
    id: 'bab8',
    shortLabel: 'Bab 8',
    title: 'Data',
    subtitle: 'Tabel frekuensi, piktogram & diagram batang',
    description: 'Baca informasi dari tabel, gambar piktogram, dan diagram batang untuk mencari nilai tertinggi, terendah, selisih, dan jumlah.',
    accentHex: '#D97706',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
    buttonBg: 'bg-amber-600',
    buttonHover: 'hover:bg-amber-700',
    questionCount: 12,
  },
  {
    id: 'bab9',
    shortLabel: 'Bab 9',
    title: 'Bilangan Cacah Sampai 1.000.000',
    subtitle: 'Nilai tempat, perbandingan & soal cerita',
    description: 'Pahami nilai tempat hingga ratus ribuan, urutkan bilangan besar, dan selesaikan operasi hitung dalam kehidupan sehari-hari.',
    accentHex: '#E11D48',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    accentBorder: 'border-rose-200',
    buttonBg: 'bg-rose-600',
    buttonHover: 'hover:bg-rose-700',
    questionCount: 12,
  },
  {
    id: 'campuran',
    shortLabel: 'Evaluasi',
    title: 'Mode Campuran Semester 2',
    subtitle: 'Latihan gabungan Bab 6 hingga Bab 9',
    description: 'Uji pemahamanmu dari seluruh materi Semester 2 dengan 16 soal acak yang mencakup sudut, bangun datar, data, dan bilangan.',
    accentHex: '#4338CA',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
    buttonBg: 'bg-indigo-600',
    buttonHover: 'hover:bg-indigo-700',
    questionCount: 16,
  },
];

export const CHAPTER_MAP: Record<ChapterId, ChapterMeta> = CHAPTERS.reduce(
  (acc, ch) => {
    acc[ch.id] = ch;
    return acc;
  },
  {} as Record<ChapterId, ChapterMeta>
);

export const ALL_QUESTIONS: Question[] = [
  // =========================================================
  // BAB 6: SUDUT (12 Soal)
  // =========================================================
  {
    id: 'b6-01',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Perhatikan gambar sudut berikut. Termasuk jenis sudut apakah sudut tersebut?',
    visual: { kind: 'angle', degrees: 45, angleType: 'lancip', vertexName: 'B', rayA: 'A', rayB: 'C' },
    options: ['Sudut lancip', 'Sudut siku-siku', 'Sudut tumpul', 'Sudut lurus'],
    correctAnswer: 'Sudut lancip',
    explanation: 'Besar sudut kurang dari 90° disebut sudut lancip.',
  },
  {
    id: 'b6-02',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Sudut yang ditandai dengan kotak kecil di pojok pada gambar di atas adalah jenis...',
    visual: { kind: 'angle', degrees: 90, angleType: 'siku', vertexName: 'O', rayA: 'P', rayB: 'Q' },
    options: ['Sudut lancip', 'Sudut siku-siku', 'Sudut tumpul', 'Sudut lurus'],
    correctAnswer: 'Sudut siku-siku',
    explanation: 'Sudut yang besarnya tepat 90° disebut sudut siku-siku dan sering ditandai simbol kotak kecil.',
  },
  {
    id: 'b6-03',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Amati bukaan sudut pada gambar. Karena besarnya di antara 90° dan 180°, sudut ini disebut...',
    visual: { kind: 'angle', degrees: 125, angleType: 'tumpul', vertexName: 'L', rayA: 'K', rayB: 'M' },
    options: ['Sudut lancip', 'Sudut siku-siku', 'Sudut tumpul', 'Sudut lurus'],
    correctAnswer: 'Sudut tumpul',
    explanation: 'Sudut yang besarnya lebih dari 90° tetapi kurang dari 180° disebut sudut tumpul.',
  },
  {
    id: 'b6-04',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Dua sinar garis membentuk garis lurus seperti pada gambar. Berapakah besar sudut lurus tersebut?',
    visual: { kind: 'angle', degrees: 180, angleType: 'lurus', vertexName: 'E', rayA: 'D', rayB: 'F' },
    options: ['90°', '120°', '180°', '360°'],
    correctAnswer: '180°',
    explanation: 'Sudut lurus membentuk setengah putaran penuh sehingga besarnya tepat 180°.',
  },
  {
    id: 'b6-05',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Baca busur derajat di atas menggunakan skala dalam (mulai dari 0° di sebelah kanan). Berapa besar sudut yang ditunjukkan?',
    visual: { kind: 'protractor', degrees: 60, showLabel: false, highlightSide: 'right', caption: 'Mulai dari 0° di kanan' },
    options: ['50°', '60°', '120°', '130°'],
    correctAnswer: '60°',
    explanation: 'Kaki sudut berada di garis 0° kanan, lalu kaki lainnya menunjuk angka 60° pada skala dalam.',
  },
  {
    id: 'b6-06',
    chapter: 'bab6',
    type: 'input',
    prompt: 'Berapakah besar sudut yang ditunjukkan jarum busur derajat di atas? (Gunakan skala dalam dari 0° di kanan)',
    visual: { kind: 'protractor', degrees: 130, showLabel: false, highlightSide: 'right', caption: 'Baca skala dalam dari 0° kanan' },
    correctAnswer: '130',
    acceptedAnswers: ['130', '130°', '130 derajat'],
    inputHint: 'Tulis angkanya saja, contoh: 90',
    inputSuffix: '°',
    inputMode: 'numeric',
    explanation: 'Dimulai dari 0° di sisi kanan, jarum menunjuk garis 130° (sudut tumpul).',
  },
  {
    id: 'b6-07',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Perhatikan busur derajat! Besar sudut yang terbentuk pada gambar adalah...',
    visual: { kind: 'protractor', degrees: 40, showLabel: false, highlightSide: 'right', caption: 'Sudut lancip pada busur' },
    options: ['30°', '40°', '140°', '150°'],
    correctAnswer: '40°',
    explanation: 'Karena sudut terlihat lebih kecil dari siku-siku (lancip), nilainya adalah 40°, bukan 140°.',
  },
  {
    id: 'b6-08',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Jarum jam dinding menunjukkan pukul 03.00. Berapakah besar sudut terkecil yang dibentuk kedua jarum jam?',
    visual: { kind: 'clock', hour: 3, minute: 0, showArc: true, caption: 'Pukul 03.00' },
    options: ['60°', '90°', '120°', '180°'],
    correctAnswer: '90°',
    explanation: 'Setiap loncatan 1 jam bernilai 30°. Dari angka 12 ke 3 ada 3 loncatan: 3 × 30° = 90° (siku-siku).',
  },
  {
    id: 'b6-09',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Pada pukul 02.00, sudut terkecil yang dibentuk jarum jam dan jarum menit termasuk jenis...',
    visual: { kind: 'clock', hour: 2, minute: 0, showArc: true, caption: 'Pukul 02.00' },
    options: ['Sudut lancip (60°)', 'Sudut siku-siku (90°)', 'Sudut tumpul (120°)', 'Sudut lurus (180°)'],
    correctAnswer: 'Sudut lancip (60°)',
    explanation: 'Dari angka 12 ke 2 ada 2 bagian jam. 2 × 30° = 60°, sehingga termasuk sudut lancip.',
  },
  {
    id: 'b6-10',
    chapter: 'bab6',
    type: 'input',
    prompt: 'Hitung besar sudut terkecil yang dibentuk kedua jarum jam saat pukul 05.00!',
    visual: { kind: 'clock', hour: 5, minute: 0, showArc: true, caption: 'Pukul 05.00 (1 jam = 30°)' },
    correctAnswer: '150',
    acceptedAnswers: ['150', '150°', '150 derajat'],
    inputHint: 'Ingat: jarak tiap angka jam = 30°',
    inputSuffix: '°',
    inputMode: 'numeric',
    explanation: 'Dari angka 12 ke 5 ada 5 langkah. 5 × 30° = 150° (sudut tumpul).',
  },
  {
    id: 'b6-11',
    chapter: 'bab6',
    type: 'mc',
    prompt: 'Saat jam dinding menunjukkan pukul 06.00 tepat, kedua jarum membentuk sudut...',
    visual: { kind: 'clock', hour: 6, minute: 0, showArc: true, caption: 'Pukul 06.00' },
    options: ['Sudut lancip', 'Sudut siku-siku', 'Sudut tumpul', 'Sudut lurus'],
    correctAnswer: 'Sudut lurus',
    explanation: 'Angka 12 dan angka 6 membentuk satu garis lurus dengan besar sudut 6 × 30° = 180°.',
  },
  {
    id: 'b6-12',
    chapter: 'bab6',
    type: 'input',
    prompt: 'Sebuah sudut siku-siku dibagi menjadi dua bagian. Jika bagian pertama 35°, berapa besar bagian kedua?',
    visual: { kind: 'protractor', degrees: 90, showLabel: true, highlightSide: 'right', caption: 'Sudut siku-siku = 90°' },
    correctAnswer: '55',
    acceptedAnswers: ['55', '55°', '55 derajat'],
    inputHint: 'Kurangi 90° dengan 35°',
    inputSuffix: '°',
    inputMode: 'numeric',
    explanation: 'Sudut siku-siku besarnya 90°. Jadi sudut kedua = 90° − 35° = 55°.',
  },

  // =========================================================
  // BAB 7: MEMBANDINGKAN CIRI-CIRI BANGUN DATAR (12 Soal)
  // =========================================================
  {
    id: 'b7-01',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Perhatikan tanda garis kecil pada ketiga sisi segitiga di atas. Bangun tersebut adalah...',
    visual: { kind: 'polygon', shape: 'segitiga-sama-sisi', showTicks: true, caption: 'Ketiga sisi sama panjang' },
    options: ['Segitiga sama sisi', 'Segitiga sama kaki', 'Segitiga siku-siku', 'Segitiga sembarang'],
    correctAnswer: 'Segitiga sama sisi',
    explanation: 'Segitiga sama sisi memiliki 3 sisi sama panjang dan 3 sudut yang sama besar (masing-masing 60°).',
  },
  {
    id: 'b7-02',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Segitiga pada gambar memiliki dua sisi yang sama panjang. Nama bangun ini adalah...',
    visual: { kind: 'polygon', shape: 'segitiga-sama-kaki', showTicks: true, caption: 'Dua sisi miring sama panjang' },
    options: ['Segitiga sama sisi', 'Segitiga sama kaki', 'Segitiga siku-siku', 'Segitiga sembarang'],
    correctAnswer: 'Segitiga sama kaki',
    explanation: 'Segitiga sama kaki mempunyai tepat 2 sisi yang sama panjang dan 2 sudut alas yang sama besar.',
  },
  {
    id: 'b7-03',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Amati tanda sudut di pojok kiri bawah segitiga ini. Bangun tersebut disebut...',
    visual: { kind: 'polygon', shape: 'segitiga-siku-siku', showRightAngles: true, caption: 'Memiliki satu sudut 90°' },
    options: ['Segitiga sama sisi', 'Segitiga tumpul', 'Segitiga siku-siku', 'Segitiga sembarang'],
    correctAnswer: 'Segitiga siku-siku',
    explanation: 'Segitiga siku-siku adalah segitiga yang memiliki satu sudut tepat 90° (siku-siku).',
  },
  {
    id: 'b7-04',
    chapter: 'bab7',
    type: 'input',
    prompt: 'Berapakah jumlah sudut siku-siku yang dimiliki oleh bangun persegi seperti pada gambar?',
    visual: { kind: 'polygon', shape: 'persegi', showTicks: true, showRightAngles: true, caption: 'Bangun datar persegi' },
    correctAnswer: '4',
    acceptedAnswers: ['4', 'empat', '4 sudut'],
    inputHint: 'Hitung tanda kotak di pojok',
    inputSuffix: 'sudut',
    inputMode: 'numeric',
    explanation: 'Persegi memiliki 4 sisi sama panjang dan 4 sudut siku-siku (masing-masing 90°).',
  },
  {
    id: 'b7-05',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Apa perbedaan utama antara persegi panjang dan persegi?',
    visual: { kind: 'polygon', shape: 'persegi-panjang', showTicks: true, showRightAngles: true, caption: 'Bangun datar persegi panjang' },
    options: [
      'Persegi panjang hanya sisi berhadapan yang sama panjang',
      'Persegi panjang tidak punya sudut siku-siku',
      'Persegi panjang hanya memiliki 3 sisi',
      'Persegi tidak memiliki sisi sejajar',
    ],
    correctAnswer: 'Persegi panjang hanya sisi berhadapan yang sama panjang',
    explanation: 'Keduanya punya 4 sudut siku-siku, tetapi pada persegi semua sisi sama panjang, sedangkan persegi panjang sisi berhadapannya saja yang sama panjang.',
  },
  {
    id: 'b7-06',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Perhatikan tanda panah sejajar pada gambar bangun segiempat ini. Nama bangun tersebut adalah...',
    visual: { kind: 'polygon', shape: 'jajargenjang', showParallel: true, showTicks: true, caption: '2 pasang sisi sejajar & miring' },
    options: ['Trapesium siku-siku', 'Layang-layang', 'Jajargenjang', 'Belah ketupat'],
    correctAnswer: 'Jajargenjang',
    explanation: 'Jajargenjang memiliki 2 pasang sisi berhadapan yang sama panjang dan sejajar, serta sudut-sudut berhadapan yang sama besar.',
  },
  {
    id: 'b7-07',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Bangun segiempat yang keempat sisinya sama panjang tetapi keempat sudutnya TIDAK harus 90° adalah...',
    visual: { kind: 'polygon', shape: 'belah-ketupat', showTicks: true, showDiagonals: true, caption: 'Diagonal saling tegak lurus' },
    options: ['Persegi panjang', 'Belah ketupat', 'Trapesium sama kaki', 'Layang-layang'],
    correctAnswer: 'Belah ketupat',
    explanation: 'Belah ketupat memiliki 4 sisi sama panjang dan 2 diagonal yang berpotongan tegak lurus.',
  },
  {
    id: 'b7-08',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Ciri khas yang tepat untuk bangun datar layang-layang pada gambar adalah...',
    visual: { kind: 'polygon', shape: 'layang-layang', showTicks: true, showDiagonals: true, caption: 'Perhatikan sisi yang berdekatan' },
    options: [
      'Memiliki 4 sisi sama panjang',
      'Memiliki 2 pasang sisi berdekatan sama panjang',
      'Memiliki 4 sudut siku-siku',
      'Kedua pasang sisinya sejajar',
    ],
    correctAnswer: 'Memiliki 2 pasang sisi berdekatan sama panjang',
    explanation: 'Layang-layang memiliki 2 pasang sisi berdekatan yang sama panjang dan diagonalnya berpotongan tegak lurus.',
  },
  {
    id: 'b7-09',
    chapter: 'bab7',
    type: 'input',
    prompt: 'Berapa pasang sisi sejajar yang dimiliki oleh bangun trapesium pada gambar di atas?',
    visual: { kind: 'polygon', shape: 'trapesium-sama-kaki', showParallel: true, showTicks: true, caption: 'Trapesium sama kaki' },
    correctAnswer: '1',
    acceptedAnswers: ['1', 'satu', '1 pasang'],
    inputHint: 'Tulis angkanya saja (misal: 1 atau 2)',
    inputSuffix: 'pasang',
    inputMode: 'numeric',
    explanation: 'Ciri utama trapesium adalah hanya memiliki tepat 1 pasang sisi yang berhadapan sejajar (sisi atas dan bawah).',
  },
  {
    id: 'b7-10',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Bangun datar pada gambar adalah trapesium siku-siku. Berapa banyak sudut siku-sikunya?',
    visual: { kind: 'polygon', shape: 'trapesium-siku', showRightAngles: true, showParallel: true, caption: 'Trapesium siku-siku' },
    options: ['1 sudut siku-siku', '2 sudut siku-siku', '3 sudut siku-siku', '4 sudut siku-siku'],
    correctAnswer: '2 sudut siku-siku',
    explanation: 'Trapesium siku-siku memiliki tepat 2 sudut siku-siku di salah satu sisi tegaknya.',
  },
  {
    id: 'b7-11',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Perhatikan ketiga sisi segitiga berikut. Karena tidak ada sisi yang sama panjang, segitiga ini disebut...',
    visual: { kind: 'polygon', shape: 'segitiga-sembarang', caption: 'Panjang sisi: 5 cm, 7 cm, 9 cm', labels: ['5 cm', '7 cm', '9 cm'] },
    options: ['Segitiga sama sisi', 'Segitiga sama kaki', 'Segitiga sembarang', 'Segitiga siku-siku'],
    correctAnswer: 'Segitiga sembarang',
    explanation: 'Segitiga sembarang memiliki 3 sisi yang panjangnya berbeda semua dan 3 sudut yang berbeda besar.',
  },
  {
    id: 'b7-12',
    chapter: 'bab7',
    type: 'mc',
    prompt: 'Manakah pasangan bangun segiempat yang SAMA-SAMA memiliki diagonal berpotongan tegak lurus?',
    visual: { kind: 'polygon', shape: 'belah-ketupat', showDiagonals: true, caption: 'Diagonal saling tegak lurus (90°)' },
    options: [
      'Belah ketupat dan layang-layang',
      'Persegi panjang dan jajargenjang',
      'Trapesium dan persegi panjang',
      'Jajargenjang dan trapesium',
    ],
    correctAnswer: 'Belah ketupat dan layang-layang',
    explanation: 'Belah ketupat, layang-layang, dan persegi memiliki diagonal yang berpotongan tegak lurus membentuk sudut 90°.',
  },

  // =========================================================
  // BAB 8: DATA (12 Soal)
  // =========================================================
  {
    id: 'b8-01',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Berdasarkan diagram batang jumlah buku yang dipinjam, pada hari apakah peminjaman paling BANYAK?',
    visual: {
      kind: 'bar-chart',
      title: 'Peminjaman Buku Perpustakaan',
      yLabel: 'Jumlah Buku',
      unit: 'buku',
      maxY: 40,
      stepY: 10,
      showValues: true,
      data: [
        { label: 'Senin', value: 20, color: '#0284C7' },
        { label: 'Selasa', value: 15, color: '#059669' },
        { label: 'Rabu', value: 35, color: '#D97706' },
        { label: 'Kamis', value: 25, color: '#E11D48' },
        { label: 'Jumat', value: 30, color: '#4F46E5' },
      ],
    },
    options: ['Senin', 'Rabu', 'Kamis', 'Jumat'],
    correctAnswer: 'Rabu',
    explanation: 'Batang tertinggi berada pada hari Rabu yaitu sebanyak 35 buku.',
  },
  {
    id: 'b8-02',
    chapter: 'bab8',
    type: 'input',
    prompt: 'Berapa SELISIH buku yang dipinjam pada hari Rabu (tertinggi) dan hari Selasa (terendah)?',
    visual: {
      kind: 'bar-chart',
      title: 'Peminjaman Buku Perpustakaan',
      yLabel: 'Jumlah Buku',
      unit: 'buku',
      maxY: 40,
      stepY: 10,
      showValues: true,
      data: [
        { label: 'Senin', value: 20, color: '#0284C7' },
        { label: 'Selasa', value: 15, color: '#059669' },
        { label: 'Rabu', value: 35, color: '#D97706' },
        { label: 'Kamis', value: 25, color: '#E11D48' },
        { label: 'Jumat', value: 30, color: '#4F46E5' },
      ],
    },
    correctAnswer: '20',
    acceptedAnswers: ['20', '20 buku'],
    inputHint: 'Kurangi nilai tertinggi dengan terendah',
    inputSuffix: 'buku',
    inputMode: 'numeric',
    explanation: 'Tertinggi = 35 buku (Rabu), terendah = 15 buku (Selasa). Selisih = 35 − 15 = 20 buku.',
  },
  {
    id: 'b8-03',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Perhatikan piktogram penjualan buah apel. Jika 1 gambar apel mewakili 5 buah, berapa apel terjual hari Rabu?',
    visual: {
      kind: 'pictogram',
      title: 'Penjualan Apel Kantin',
      symbolType: 'apple',
      unitPerSymbol: 5,
      symbolLabel: 'apel',
      rows: [
        { label: 'Senin', count: 3 },
        { label: 'Selasa', count: 2 },
        { label: 'Rabu', count: 4 },
        { label: 'Kamis', count: 3 },
      ],
    },
    options: ['4 buah', '15 buah', '20 buah', '25 buah'],
    correctAnswer: '20 buah',
    explanation: 'Hari Rabu memiliki 4 gambar apel. Karena 1 gambar = 5 buah, maka 4 × 5 = 20 buah.',
  },
  {
    id: 'b8-04',
    chapter: 'bab8',
    type: 'input',
    prompt: 'Hitung TOTAL seluruh buah apel yang terjual dari hari Senin sampai Kamis pada piktogram di atas!',
    visual: {
      kind: 'pictogram',
      title: 'Penjualan Apel Kantin',
      symbolType: 'apple',
      unitPerSymbol: 5,
      symbolLabel: 'apel',
      rows: [
        { label: 'Senin', count: 3 },
        { label: 'Selasa', count: 2 },
        { label: 'Rabu', count: 4 },
        { label: 'Kamis', count: 3 },
      ],
    },
    correctAnswer: '60',
    acceptedAnswers: ['60', '60 buah', '60 apel'],
    inputHint: 'Jumlah gambar × 5',
    inputSuffix: 'apel',
    inputMode: 'numeric',
    explanation: 'Total gambar apel = 3 + 2 + 4 + 3 = 12 gambar. Maka 12 × 5 = 60 buah apel.',
  },
  {
    id: 'b8-05',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Lihat tabel frekuensi hobi siswa Kelas 5 berikut. Hobi apakah yang paling SEDIKIT peminatnya?',
    visual: {
      kind: 'freq-table',
      title: 'Data Hobi Siswa Kelas 5',
      colHeaders: ['Jenis Hobi', 'Jumlah Siswa'],
      rows: [
        { label: 'Sepak Bola', value: '12 siswa' },
        { label: 'Menggambar', value: '8 siswa' },
        { label: 'Membaca', value: '10 siswa' },
        { label: 'Catur', value: '4 siswa' },
        { label: 'Bulu Tangkis', value: '6 siswa' },
      ],
    },
    options: ['Menggambar', 'Bulu Tangkis', 'Catur', 'Membaca'],
    correctAnswer: 'Catur',
    explanation: 'Pada tabel frekuensi, nilai terkecil adalah 4 siswa yaitu hobi Catur.',
  },
  {
    id: 'b8-06',
    chapter: 'bab8',
    type: 'input',
    prompt: 'Berapa jumlah seluruh siswa Kelas 5 yang tercatat dalam tabel hobi di atas?',
    visual: {
      kind: 'freq-table',
      title: 'Data Hobi Siswa Kelas 5',
      colHeaders: ['Jenis Hobi', 'Jumlah Siswa'],
      rows: [
        { label: 'Sepak Bola', value: '12 siswa' },
        { label: 'Menggambar', value: '8 siswa' },
        { label: 'Membaca', value: '10 siswa' },
        { label: 'Catur', value: '4 siswa' },
        { label: 'Bulu Tangkis', value: '6 siswa' },
      ],
    },
    correctAnswer: '40',
    acceptedAnswers: ['40', '40 siswa'],
    inputHint: 'Jumlahkan semua angka siswa',
    inputSuffix: 'siswa',
    inputMode: 'numeric',
    explanation: '12 + 8 + 10 + 4 + 6 = 40 siswa.',
  },
  {
    id: 'b8-07',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Berdasarkan diagram batang hasil panen mangga, pada bulan apa hasil panen mencapai tepat 50 kg?',
    visual: {
      kind: 'bar-chart',
      title: 'Hasil Panen Mangga Pak Budi',
      yLabel: 'Berat (kg)',
      unit: 'kg',
      maxY: 60,
      stepY: 10,
      showValues: false,
      data: [
        { label: 'Mei', value: 30, color: '#059669' },
        { label: 'Juni', value: 50, color: '#D97706' },
        { label: 'Juli', value: 40, color: '#0284C7' },
        { label: 'Agustus', value: 20, color: '#E11D48' },
      ],
    },
    options: ['Mei', 'Juni', 'Juli', 'Agustus'],
    correctAnswer: 'Juni',
    explanation: 'Tinggi batang bulan Juni tepat sejajar dengan garis 50 kg pada sumbu tegak.',
  },
  {
    id: 'b8-08',
    chapter: 'bab8',
    type: 'input',
    prompt: 'Hitung jumlah total hasil panen mangga dari bulan Mei sampai Agustus pada diagram batang di atas!',
    visual: {
      kind: 'bar-chart',
      title: 'Hasil Panen Mangga Pak Budi',
      yLabel: 'Berat (kg)',
      unit: 'kg',
      maxY: 60,
      stepY: 10,
      showValues: true,
      data: [
        { label: 'Mei', value: 30, color: '#059669' },
        { label: 'Juni', value: 50, color: '#D97706' },
        { label: 'Juli', value: 40, color: '#0284C7' },
        { label: 'Agustus', value: 20, color: '#E11D48' },
      ],
    },
    correctAnswer: '140',
    acceptedAnswers: ['140', '140 kg'],
    inputHint: 'Tambahkan keempat batang',
    inputSuffix: 'kg',
    inputMode: 'numeric',
    explanation: '30 + 50 + 40 + 20 = 140 kg.',
  },
  {
    id: 'b8-09',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Perhatikan piktogram bintang prestasi kelompok. Jika 1 bintang = 10 poin, berapa poin Kelompok C?',
    visual: {
      kind: 'pictogram',
      title: 'Poin Prestasi Kelompok',
      symbolType: 'star',
      unitPerSymbol: 10,
      symbolLabel: 'poin',
      rows: [
        { label: 'Kelompok A', count: 4 },
        { label: 'Kelompok B', count: 3 },
        { label: 'Kelompok C', count: 5 },
        { label: 'Kelompok D', count: 2 },
      ],
    },
    options: ['30 poin', '40 poin', '50 poin', '60 poin'],
    correctAnswer: '50 poin',
    explanation: 'Kelompok C memiliki 5 gambar bintang. 5 × 10 = 50 poin.',
  },
  {
    id: 'b8-10',
    chapter: 'bab8',
    type: 'input',
    prompt: 'Berapa SELISIH poin antara kelompok tertinggi (C) dan kelompok terendah (D)?',
    visual: {
      kind: 'pictogram',
      title: 'Poin Prestasi Kelompok',
      symbolType: 'star',
      unitPerSymbol: 10,
      symbolLabel: 'poin',
      rows: [
        { label: 'Kelompok A', count: 4 },
        { label: 'Kelompok B', count: 3 },
        { label: 'Kelompok C', count: 5 },
        { label: 'Kelompok D', count: 2 },
      ],
    },
    correctAnswer: '30',
    acceptedAnswers: ['30', '30 poin'],
    inputHint: 'Poin Kelompok C dikurangi Kelompok D',
    inputSuffix: 'poin',
    inputMode: 'numeric',
    explanation: 'Kelompok C = 50 poin, Kelompok D = 20 poin. Selisihnya = 50 − 20 = 30 poin.',
  },
  {
    id: 'b8-11',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Dari tabel nilai ulangan Matematika berikut, berapa banyak siswa yang memperoleh nilai di ATAS 80?',
    visual: {
      kind: 'freq-table',
      title: 'Nilai Ulangan Matematika',
      colHeaders: ['Nilai', 'Banyak Siswa'],
      rows: [
        { label: '70', value: '5 siswa' },
        { label: '80', value: '9 siswa' },
        { label: '90', value: '7 siswa' },
        { label: '100', value: '4 siswa' },
      ],
    },
    options: ['7 siswa', '9 siswa', '11 siswa', '20 siswa'],
    correctAnswer: '11 siswa',
    explanation: 'Nilai di atas 80 adalah nilai 90 (7 siswa) dan nilai 100 (4 siswa). Jadi 7 + 4 = 11 siswa.',
  },
  {
    id: 'b8-12',
    chapter: 'bab8',
    type: 'mc',
    prompt: 'Perhatikan piktogram sumbangan buku cerita. 1 gambar buku = 4 buku. Kelas manakah yang menyumbang 16 buku?',
    visual: {
      kind: 'pictogram',
      title: 'Sumbangan Buku Cerita',
      symbolType: 'book',
      unitPerSymbol: 4,
      symbolLabel: 'buku',
      rows: [
        { label: 'Kelas 3', count: 2 },
        { label: 'Kelas 4', count: 3 },
        { label: 'Kelas 5', count: 4 },
        { label: 'Kelas 6', count: 5 },
      ],
    },
    options: ['Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'],
    correctAnswer: 'Kelas 5',
    explanation: 'Untuk mendapat 16 buku dibutuhkan 16 ÷ 4 = 4 gambar buku. Kelas yang memiliki 4 gambar buku adalah Kelas 5.',
  },

  // =========================================================
  // BAB 9: BILANGAN CACAH SAMPAI 1.000.000 (12 Soal)
  // =========================================================
  {
    id: 'b9-01',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Perhatikan tabel nilai tempat berikut. Bagaimana cara membaca bilangan tersebut dengan benar?',
    visual: {
      kind: 'place-value',
      digits: ['3', '4', '5', '2', '1', '0'],
      caption: 'Bilangan enam angka',
    },
    options: [
      'Tiga ratus empat puluh lima ribu dua ratus sepuluh',
      'Tiga ratus lima puluh empat ribu dua ratus sepuluh',
      'Tiga puluh empat ribu lima ratus dua puluh satu',
      'Tiga ratus empat puluh lima ribu seratus dua puluh',
    ],
    correctAnswer: 'Tiga ratus empat puluh lima ribu dua ratus sepuluh',
    explanation: 'Bagian ribuan adalah 345 (tiga ratus empat puluh lima ribu) dan bagian satuan adalah 210 (dua ratus sepuluh).',
  },
  {
    id: 'b9-02',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Pada bilangan 582.469, angka 8 yang disorot menempati nilai tempat...',
    visual: {
      kind: 'place-value',
      digits: ['5', '8', '2', '4', '6', '9'],
      highlightIndex: 1,
      caption: 'Perhatikan kolom yang berwarna',
    },
    options: ['Ratus ribuan', 'Puluh ribuan', 'Ribuan', 'Ratusan'],
    correctAnswer: 'Puluh ribuan',
    explanation: 'Dari kanan ke kiri: 9 (satuan), 6 (puluhan), 4 (ratusan), 2 (ribuan), 8 (puluh ribuan), 5 (ratus ribuan).',
  },
  {
    id: 'b9-03',
    chapter: 'bab9',
    type: 'input',
    prompt: 'Tuliskan lambang bilangan untuk: "Empat ratus dua puluh ribu tujuh ratus lima"!',
    visual: {
      kind: 'compare-cards',
      cards: ['Empat ratus dua puluh ribu', 'tujuh ratus lima'],
      mode: 'single',
      caption: 'Tulis dalam angka',
    },
    correctAnswer: '420705',
    acceptedAnswers: ['420705', '420.705'],
    inputHint: 'Boleh pakai titik atau tanpa titik',
    inputMode: 'numeric',
    explanation: 'Empat ratus dua puluh ribu = 420.000, tujuh ratus lima = 705. Gabungannya adalah 420.705.',
  },
  {
    id: 'b9-04',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Tanda perbandingan manakah yang tepat untuk mengisi kotak kosong di antara kedua bilangan tersebut?',
    visual: {
      kind: 'compare-cards',
      cards: ['274.850', '?', '278.120'],
      mode: 'compare',
      highlightIndex: 1,
      caption: 'Bandingkan mulai dari angka paling kiri',
    },
    options: ['< (kurang dari)', '> (lebih dari)', '= (sama dengan)', '≠ (tidak dapat dibandingkan)'],
    correctAnswer: '< (kurang dari)',
    explanation: 'Ratus ribuan (2=2), puluh ribuan (7=7), ribuan (4 < 8). Jadi 274.850 < 278.120.',
  },
  {
    id: 'b9-05',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Urutkan ketiga bilangan pada kartu dari yang paling KECIL ke yang paling BESAR!',
    visual: {
      kind: 'compare-cards',
      cards: ['615.000', '598.400', '609.250'],
      mode: 'order',
      caption: 'Dari terkecil → terbesar',
    },
    options: [
      '598.400, 609.250, 615.000',
      '615.000, 609.250, 598.400',
      '598.400, 615.000, 609.250',
      '609.250, 598.400, 615.000',
    ],
    correctAnswer: '598.400, 609.250, 615.000',
    explanation: 'Bandingkan puluh ribuan/ratus ribuan: 598.400 paling kecil, diikuti 609.250, dan 615.000 paling besar.',
  },
  {
    id: 'b9-06',
    chapter: 'bab9',
    type: 'input',
    prompt: 'Berapakah NILAI angka 7 yang disorot pada bilangan 734.520? (Tulis nilai lengkapnya)',
    visual: {
      kind: 'place-value',
      digits: ['7', '3', '4', '5', '2', '0'],
      highlightIndex: 0,
      caption: 'Nilai angka di tempat ratus ribuan',
    },
    correctAnswer: '700000',
    acceptedAnswers: ['700000', '700.000'],
    inputHint: 'Contoh format: 500000',
    inputMode: 'numeric',
    explanation: 'Angka 7 menempati tempat ratus ribuan sehingga nilainya adalah 7 × 100.000 = 700.000.',
  },
  {
    id: 'b9-07',
    chapter: 'bab9',
    type: 'input',
    prompt: 'Sekolah menjual tiket bazar. Hari pertama terjual 125.000 rupiah dan hari kedua 240.000 rupiah. Berapa total uang seluruhnya?',
    visual: {
      kind: 'word-story',
      title: 'Penjualan Tiket Bazar Sekolah',
      items: [
        { label: 'Hari Pertama', value: 'Rp 125.000', tone: 'sky' },
        { label: 'Hari Kedua', value: 'Rp 240.000', tone: 'emerald' },
      ],
      note: 'Hitung jumlah keduanya',
    },
    correctAnswer: '365000',
    acceptedAnswers: ['365000', '365.000', 'Rp 365.000', 'Rp365.000'],
    inputHint: 'Tulis angkanya saja (boleh pakai titik)',
    inputSuffix: 'rupiah',
    inputMode: 'numeric',
    explanation: '125.000 + 240.000 = 365.000 rupiah.',
  },
  {
    id: 'b9-08',
    chapter: 'bab9',
    type: 'input',
    prompt: 'Ibu membawa uang Rp 500.000 untuk membeli seragam sekolah seharga Rp 325.000. Berapa sisa uang kembalian Ibu?',
    visual: {
      kind: 'word-story',
      title: 'Belanja Seragam Sekolah',
      items: [
        { label: 'Uang Ibu', value: 'Rp 500.000', tone: 'indigo' },
        { label: 'Harga Seragam', value: 'Rp 325.000', tone: 'rose' },
      ],
      note: 'Hitung selisih (kembalian)',
    },
    correctAnswer: '175000',
    acceptedAnswers: ['175000', '175.000', 'Rp 175.000', 'Rp175.000'],
    inputHint: 'Uang Ibu dikurangi harga seragam',
    inputSuffix: 'rupiah',
    inputMode: 'numeric',
    explanation: '500.000 − 325.000 = 175.000 rupiah.',
  },
  {
    id: 'b9-09',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Sebuah toko membeli 25 kotak pensil. Jika harga setiap kotak Rp 12.000, berapa total uang yang harus dibayar?',
    visual: {
      kind: 'word-story',
      title: 'Pembelian Kotak Pensil',
      items: [
        { label: 'Banyak Kotak', value: '25 kotak', tone: 'amber' },
        { label: 'Harga 1 Kotak', value: 'Rp 12.000', tone: 'sky' },
      ],
      note: 'Operasi hitung perkalian',
    },
    options: ['Rp 250.000', 'Rp 280.000', 'Rp 300.000', 'Rp 320.000'],
    correctAnswer: 'Rp 300.000',
    explanation: '25 × 12.000 = (25 × 12) × 1.000 = 300 × 1.000 = Rp 300.000.',
  },
  {
    id: 'b9-10',
    chapter: 'bab9',
    type: 'input',
    prompt: 'Hadiah lomba sebesar Rp 480.000 akan dibagikan sama rata kepada 4 pemenang. Berapa rupiah yang diterima setiap pemenang?',
    visual: {
      kind: 'word-story',
      title: 'Pembagian Hadiah Lomba',
      items: [
        { label: 'Total Hadiah', value: 'Rp 480.000', tone: 'emerald' },
        { label: 'Jumlah Pemenang', value: '4 orang', tone: 'indigo' },
      ],
      note: 'Dibagi sama rata',
    },
    correctAnswer: '120000',
    acceptedAnswers: ['120000', '120.000', 'Rp 120.000', 'Rp120.000'],
    inputHint: 'Bagi 480.000 dengan 4',
    inputSuffix: 'rupiah',
    inputMode: 'numeric',
    explanation: '480.000 ÷ 4 = 120.000 rupiah per pemenang.',
  },
  {
    id: 'b9-11',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Perhatikan pola bilangan loncat berikut. Bilangan berapa yang tepat untuk mengisi kotak "?"?',
    visual: {
      kind: 'compare-cards',
      cards: ['150.000', '200.000', '250.000', '?'],
      mode: 'pattern',
      highlightIndex: 3,
      caption: 'Bertambah tetap setiap langkah',
    },
    options: ['275.000', '300.000', '350.000', '400.000'],
    correctAnswer: '300.000',
    explanation: 'Setiap langkah bertambah 50.000. Jadi 250.000 + 50.000 = 300.000.',
  },
  {
    id: 'b9-12',
    chapter: 'bab9',
    type: 'mc',
    prompt: 'Manakah dekomposisi (penguraian) yang BENAR untuk bilangan 604.250?',
    visual: {
      kind: 'place-value',
      digits: ['6', '0', '4', '2', '5', '0'],
      caption: 'Uraikan menurut nilai tempatnya',
    },
    options: [
      '600.000 + 4.000 + 200 + 50',
      '600.000 + 40.000 + 200 + 50',
      '60.000 + 4.000 + 200 + 50',
      '600.000 + 4.000 + 20 + 5',
    ],
    correctAnswer: '600.000 + 4.000 + 200 + 50',
    explanation: '6 ratusan ribu (600.000) + 0 puluhan ribu + 4 ribuan (4.000) + 2 ratusan (200) + 5 puluhan (50) + 0 satuan.',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildSessionQuestions(chapter: ChapterId): Question[] {
  if (chapter === 'campuran') {
    const byChapter: Exclude<ChapterId, 'campuran'>[] = ['bab6', 'bab7', 'bab8', 'bab9'];
    const picked = byChapter.flatMap((ch) =>
      shuffle(ALL_QUESTIONS.filter((q) => q.chapter === ch)).slice(0, 4)
    );
    return shuffle(picked);
  }
  return shuffle(ALL_QUESTIONS.filter((q) => q.chapter === chapter));
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^rp\.?\s*/i, '')
    .replace(/\s+/g, ' ')
    .replace(/°/g, '')
    .trim();
}

function stripNumericSeparators(raw: string): string {
  return normalizeAnswer(raw).replace(/[.,\s]/g, '');
}

export function checkAnswer(question: Question, studentAnswer: string): boolean {
  if (!studentAnswer.trim()) return false;
  if (question.type === 'mc') {
    return studentAnswer.trim() === question.correctAnswer.trim();
  }

  const normalizedInput = normalizeAnswer(studentAnswer);
  const numericInput = stripNumericSeparators(studentAnswer);

  const candidates = [question.correctAnswer, ...(question.acceptedAnswers ?? [])];
  return candidates.some((cand) => {
    const normCand = normalizeAnswer(cand);
    const numCand = stripNumericSeparators(cand);
    return normalizedInput === normCand || (question.inputMode === 'numeric' && numericInput === numCand);
  });
}

export function getPredicateAndStars(score: number): { predicate: string; stars: number } {
  if (score >= 90) return { predicate: 'Luar Biasa!', stars: 5 };
  if (score >= 80) return { predicate: 'Hebat Sekali!', stars: 4 };
  if (score >= 70) return { predicate: 'Bagus!', stars: 3 };
  if (score >= 55) return { predicate: 'Cukup Baik', stars: 2 };
  return { predicate: 'Ayo Semangat Lagi!', stars: 1 };
}
