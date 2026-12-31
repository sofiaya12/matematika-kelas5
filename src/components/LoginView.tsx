import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import { ADMIN_PIN, CLASS_LABEL, CURRICULUM_LABEL, SEMESTER_LABEL } from '../config';
import { STUDENTS } from '../data/students';
import type { Student } from '../types';

const HERO_IMG = '/src/assets/images/hero_math_adventure_1798689147235.jpg';

interface LoginViewProps {
  onStudentLogin: (student: Student) => void;
  onAdminLogin: () => void;
  onPlayClick: () => void;
}

export function LoginView({ onStudentLogin, onAdminLogin, onPlayClick }: LoginViewProps) {
  const [role, setRole] = useState<'siswa' | 'admin'>('siswa');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [studentError, setStudentError] = useState('');

  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [imgError, setImgError] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return STUDENTS;
    return STUDENTS.filter(
      (s) => s.name.toLowerCase().includes(q) || String(s.id) === q
    );
  }, [searchQuery]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (dropdownOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [dropdownOpen]);

  const handleRoleSwitch = (nextRole: 'siswa' | 'admin') => {
    onPlayClick();
    setRole(nextRole);
    setStudentError('');
    setAdminError('');
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayClick();
    if (!selectedStudent) {
      setStudentError('Silakan pilih nama kamu dari daftar terlebih dahulu.');
      setDropdownOpen(true);
      return;
    }
    setStudentError('');
    onStudentLogin(selectedStudent);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayClick();
    if (pin.trim() === ADMIN_PIN) {
      setAdminError('');
      onAdminLogin();
    } else {
      setAdminError('Kata sandi guru tidak sesuai. Silakan coba lagi.');
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl items-stretch gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:py-12">
      {/* Left Hero Column */}
      <section className="flex flex-col justify-between gap-6 lg:col-span-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-sky-700">
            Matematika {CLASS_LABEL} SD · {SEMESTER_LABEL} · {CURRICULUM_LABEL}
          </p>
          <h1
            className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Belajar Matematika jadi seru dan penuh tantangan
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            Latihan interaktif lengkap dengan gambar busur derajat, bangun datar, diagram batang, dan bilangan hingga 1.000.000. Kumpulkan bintang serta lencana prestasimu!
          </p>
        </div>

        {/* Generated Hero Illustration with resilient fallback */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {!imgError ? (
            <img
              src={HERO_IMG}
              alt="Ilustrasi alat matematika ceria berupa busur derajat, jam dinding, balok bangun datar, diagram batang, dan pensil warna"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[4/3] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-amber-50 p-6 text-center">
              <svg width="110" height="72" viewBox="0 0 110 72" aria-hidden="true">
                <path d="M12 60 A43 43 0 0 1 98 60 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
                <polygon points="34,58 55,20 76,58" fill="#A7F3D0" stroke="#059669" strokeWidth="2.5" />
                <circle cx="84" cy="24" r="10" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" />
              </svg>
              <p className="mt-3 font-display text-lg font-bold text-slate-800">
                Sudut · Bangun Datar · Data · Bilangan
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
          <span>Bab 6 Sudut</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>Bab 7 Bangun Datar</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>Bab 8 Data</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>Bab 9 Bilangan</span>
        </div>
      </section>

      {/* Right Login Card Column */}
      <section className="flex flex-col justify-center lg:col-span-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-1.5 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => handleRoleSwitch('siswa')}
              className={`min-h-[44px] flex-1 rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
                role === 'siswa'
                  ? 'bg-white text-sky-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pemain (Siswa)
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch('admin')}
              className={`min-h-[44px] flex-1 rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
                role === 'admin'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Admin (Guru)
            </button>
          </div>

          {role === 'siswa' ? (
            <form onSubmit={handleStudentSubmit} className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Pilih Namamu
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Kelas otomatis tercatat sebagai <strong className="text-slate-900">{CLASS_LABEL}</strong>. Cari lalu pilih namamu dari daftar di bawah.
                </p>
              </div>

              {/* Searchable Dropdown */}
              <div ref={dropdownRef} className="relative">
                <label
                  htmlFor="student-picker-btn"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Nama Siswa ({STUDENTS.length} siswa)
                </label>

                <button
                  id="student-picker-btn"
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setDropdownOpen((prev) => !prev);
                  }}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="listbox"
                  className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    dropdownOpen
                      ? 'border-sky-500 bg-sky-50/40'
                      : studentError
                      ? 'border-rose-400 bg-rose-50/30'
                      : 'border-slate-300 bg-white hover:border-sky-400'
                  }`}
                >
                  <span className={selectedStudent ? 'font-semibold text-slate-900' : 'text-slate-500'}>
                    {selectedStudent
                      ? `${selectedStudent.id}. ${selectedStudent.name}`
                      : 'Ketuk untuk mencari & memilih nama...'}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {selectedStudent && (
                      <span
                        role="button"
                        tabIndex={0}
                        aria-label="Hapus pilihan nama"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayClick();
                          setSelectedStudent(null);
                          setSearchQuery('');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.stopPropagation();
                            setSelectedStudent(null);
                            setSearchQuery('');
                          }
                        }}
                        className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </span>
                    )}
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 transition-transform ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {dropdownOpen && (
                  <div className="animate-pop-in absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                    <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-3.5 py-2.5">
                      <Search className="h-4 w-4 shrink-0 text-slate-400" />
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Ketik sebagian nama atau nomor absen..."
                        className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Bersihkan pencarian"
                          className="rounded p-0.5 text-slate-400 hover:text-slate-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <ul
                      role="listbox"
                      aria-label="Daftar siswa Kelas 5"
                      className="max-h-64 overflow-y-auto py-1"
                    >
                      {filteredStudents.length === 0 ? (
                        <li className="px-4 py-6 text-center text-sm text-slate-500">
                          Nama tidak ditemukan. Coba kata kunci lain.
                        </li>
                      ) : (
                        filteredStudents.map((s) => {
                          const isSelected = selectedStudent?.id === s.id;
                          return (
                            <li key={s.id}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  onPlayClick();
                                  setSelectedStudent(s);
                                  setDropdownOpen(false);
                                  setStudentError('');
                                }}
                                className={`flex min-h-[44px] w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition-colors ${
                                  isSelected
                                    ? 'bg-sky-50 font-bold text-sky-800'
                                    : 'text-slate-800 hover:bg-slate-50'
                                }`}
                              >
                                <span className="truncate">
                                  <span className="mr-2 inline-block w-6 font-mono text-xs text-slate-400 tabular-nums">
                                    {s.id}.
                                  </span>
                                  {s.name}
                                </span>
                                {isSelected && <UserCheck className="h-4 w-4 shrink-0 text-sky-600" />}
                              </button>
                            </li>
                          );
                        })
                      )}
                    </ul>
                  </div>
                )}
              </div>

              {studentError && (
                <p role="alert" className="text-sm font-semibold text-rose-600">
                  {studentError}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-sky-600 px-6 py-3 text-base font-bold text-white shadow-sm transition-all hover:bg-sky-700 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                Masuk &amp; Mulai Belajar
              </button>

              <p className="text-center text-xs text-slate-500">
                Nilai dan lencana otomatis tersimpan di perangkat ini.
              </p>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Masuk Dashboard Guru
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Masukkan kata sandi guru untuk membuka rekap nilai {STUDENTS.length} siswa, ekspor Google Docs, cetak PDF, dan pengaturan sinkronisasi.
                </p>
              </div>

              <div>
                <label
                  htmlFor="admin-pin-input"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Kata Sandi / PIN Guru
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="admin-pin-input"
                    type={showPin ? 'text' : 'password'}
                    value={pin}
                    onChange={(e) => {
                      setPin(e.target.value);
                      setAdminError('');
                    }}
                    placeholder="Masukkan kata sandi guru"
                    autoComplete="current-password"
                    className={`min-h-[50px] w-full rounded-xl border py-3 pr-11 pl-10 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      adminError ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300 bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin((p) => !p)}
                    aria-label={showPin ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {adminError && (
                <p role="alert" className="text-sm font-semibold text-rose-600">
                  {adminError}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-base font-bold text-white shadow-sm transition-all hover:bg-indigo-700 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Buka Dashboard Guru
              </button>

              <p className="text-center text-xs text-slate-500">
                Kata sandi awal dapat diubah langsung di pengaturan kode sumber (<code className="font-mono">ADMIN_PIN</code>).
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
