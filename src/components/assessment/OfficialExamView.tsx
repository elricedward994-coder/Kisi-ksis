import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  PlayCircle,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import {
  EXAM_QUESTIONS,
  KISI_KISI_META,
  QuestionType,
  TOPIC_LABELS,
} from '../../data/pjokData';
import {
  SEJARAH_META,
  SEJARAH_QUESTIONS,
  SEJARAH_TOPIC_LABELS,
} from '../../data/sejarahData';
import { ChestPassDiagram, StartMediumDiagram } from '../diagrams/QuestionDiagrams';
import { soundFx } from '../../utils/soundFx';
import { SubjectId } from '../motion/MotionVideoPlayer';

interface OfficialExamViewProps {
  subject: SubjectId;
  initialQuestionId?: number | null;
  onClearInitialQuestion?: () => void;
  onOpenVideoChapter: (chapterIndex: number) => void;
}

interface GenericExamQuestion {
  id: number;
  type: QuestionType;
  topic: string;
  topicLabel: string;
  cognitiveLevel: string;
  indicator: string;
  chapterIndex: number;
  prompt: string;
  visualAid?: 'chest_pass' | 'start_medium' | 'imt_formula';
  options: string[];
  correctAnswers: number[];
  explanation: string;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

function areExactEqual(a: number[] | undefined, b: number[]): boolean {
  if (!a || a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((val, idx) => val === sb[idx]);
}

export const OfficialExamView: React.FC<OfficialExamViewProps> = ({
  subject,
  initialQuestionId,
  onClearInitialQuestion,
  onOpenVideoChapter,
}) => {
  const storageKey = subject === 'sejarah' ? 'sejarah_exam_state_v1' : 'pjok_exam_state_v1';
  const questions: GenericExamQuestion[] = subject === 'sejarah' ? SEJARAH_QUESTIONS : EXAM_QUESTIONS;
  const meta = subject === 'sejarah' ? SEJARAH_META : KISI_KISI_META;
  const topicLabels: Record<string, string> = subject === 'sejarah' ? SEJARAH_TOPIC_LABELS : TOPIC_LABELS;

  const [status, setStatus] = useState<'intro' | 'running' | 'submitted'>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.status === 'running' || parsed.status === 'submitted') return parsed.status;
      }
    } catch {
      // ignore
    }
    return 'intro';
  });

  const [currentIdx, setCurrentIdx] = useState<number>(() => {
    if (initialQuestionId && initialQuestionId >= 1 && initialQuestionId <= questions.length) {
      return initialQuestionId - 1;
    }
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved).currentIdx ?? 0;
    } catch {
      // ignore
    }
    return 0;
  });

  const [answers, setAnswers] = useState<Record<number, number[]>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved).answers ?? {};
    } catch {
      // ignore
    }
    return {};
  });

  const [flagged, setFlagged] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved).flagged ?? [];
    } catch {
      // ignore
    }
    return [];
  });

  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && typeof JSON.parse(saved).secondsLeft === 'number') {
        return JSON.parse(saved).secondsLeft;
      }
    } catch {
      // ignore
    }
    return meta.alokasiWaktuMenit * 60;
  });

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileSheet, setShowMobileSheet] = useState(false);

  useEffect(() => {
    if (initialQuestionId && initialQuestionId >= 1 && initialQuestionId <= questions.length) {
      if (status === 'intro') {
        setStatus('running');
      }
      setCurrentIdx(initialQuestionId - 1);
      onClearInitialQuestion?.();
    }
  }, [initialQuestionId, questions.length, status, onClearInitialQuestion]);

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ status, currentIdx, answers, flagged, secondsLeft })
      );
    } catch {
      // ignore
    }
  }, [storageKey, status, currentIdx, answers, flagged, secondsLeft]);

  useEffect(() => {
    if (status !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setStatus('submitted');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  const currentQuestion = questions[currentIdx] || questions[0];
  const answeredCount = useMemo(
    () => questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length,
    [questions, answers]
  );

  const handleStartExam = () => {
    setStatus('running');
    setCurrentIdx(0);
    setAnswers({});
    setFlagged([]);
    setSecondsLeft(meta.alokasiWaktuMenit * 60);
    soundFx.playKineticPop(1);
  };

  const handleSelectOption = (optIdx: number) => {
    const q = currentQuestion;
    setAnswers((prev) => {
      const existing = prev[q.id] || [];
      if (q.type === 'pgk') {
        const updated = existing.includes(optIdx)
          ? existing.filter((x) => x !== optIdx)
          : [...existing, optIdx];
        return { ...prev, [q.id]: updated };
      }
      return { ...prev, [q.id]: [optIdx] };
    });
  };

  const handleToggleFlag = (id: number) => {
    setFlagged((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmitExam = () => {
    setShowConfirmModal(false);
    setShowMobileSheet(false);
    setStatus('submitted');
    soundFx.playSuccessChime();
  };

  const formatTimer = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const rem = sec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const navGroups =
    subject === 'sejarah'
      ? [
          { title: 'Bagian 1 (Nomor 1–20)', slice: questions.slice(0, 20) },
          { title: 'Bagian 2 (Nomor 21–40)', slice: questions.slice(20, 40) },
        ]
      : [
          { title: 'Pilihan Ganda (1–20)', slice: questions.slice(0, 20) },
          { title: 'Benar / Salah (21–30)', slice: questions.slice(20, 30) },
          { title: 'PG Kompleks (31–40)', slice: questions.slice(30, 40) },
        ];

  const renderNumberGroups = (onSelectJump: () => void) => (
    <div className="space-y-4">
      {navGroups.map((group) => (
        <div key={group.title}>
          <div className="mb-2 text-xs font-semibold text-slate-600">{group.title}</div>
          <div className="grid grid-cols-5 gap-2">
            {group.slice.map((q) => {
              const active = q.id - 1 === currentIdx;
              const answered = (answers[q.id]?.length ?? 0) > 0;
              const marked = flagged.includes(q.id);

              let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
              if (active) {
                btnStyle = 'border-slate-900 bg-slate-900 text-white';
              } else if (marked) {
                btnStyle = 'border-amber-400 bg-amber-50 text-amber-900';
              } else if (answered) {
                btnStyle = 'border-sky-300 bg-sky-50 text-sky-900';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(q.id - 1);
                    onSelectJump();
                  }}
                  className={`min-h-[44px] rounded-xl border font-mono text-xs font-semibold tabular-nums transition-colors active:scale-[0.96] ${btnStyle}`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  if (status === 'intro') {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="border-b border-slate-100 pb-5">
          <div className="text-xs font-medium text-slate-500">
            {meta.jenisSekolah} · {meta.kurikulum} · TP {meta.tahunPelajaran}
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Simulasi Ujian {meta.mataPelajaran} Kelas {meta.kelasFase}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Seluruh 40 butir soal disusun satu-per-satu mengikuti setiap indikator pada dokumen Kisi-Kisi {meta.mataPelajaran}.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4">
            <div className="text-xs text-slate-500">Alokasi Waktu</div>
            <div className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900 sm:text-xl">
              {meta.alokasiWaktuMenit} Menit
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4">
            <div className="text-xs text-slate-500">Jumlah Butir</div>
            <div className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900 sm:text-xl">
              {meta.jumlahSoal} Soal
            </div>
          </div>
          <div className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:col-span-1 sm:p-4">
            <div className="text-xs text-slate-500">Komposisi Bentuk Soal</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">
              {subject === 'sejarah' ? '40 Pilihan Ganda' : '20 PG · 10 B/S · 10 PG Kompleks'}
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
          <div className="font-semibold text-slate-900">Petunjuk Pengerjaan:</div>
          {subject === 'sejarah' ? (
            <>
              <p>1. Nomor 1–40 disusun tepat sesuai urutan indikator kisi-kisi Sejarah (konsep sejarah, penelitian, Hindu-Buddha, hingga Majapahit &amp; Candra Sengkala).</p>
              <p>2. Pilih satu jawaban paling tepat pada setiap soal, atau tandai soal yang ingin ditinjau kembali.</p>
            </>
          ) : (
            <>
              <p>1. Nomor 1–20 adalah Pilihan Ganda (pilih satu jawaban paling tepat).</p>
              <p>2. Nomor 21–30 adalah Benar / Salah (evaluasi kesesuaian pernyataan).</p>
              <p>3. Nomor 31–40 adalah Pilihan Ganda Kompleks (centang semua pernyataan yang benar).</p>
            </>
          )}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleStartExam}
            className="min-h-[48px] w-full rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.98] sm:w-auto sm:float-right whitespace-nowrap shrink-0"
          >
            Mulai Simulasi Ujian (90 Menit)
          </button>
          <div className="clear-both" />
        </div>
      </div>
    );
  }

  if (status === 'submitted') {
    const correctCount = questions.filter((q) =>
      areExactEqual(answers[q.id], q.correctAnswers)
    ).length;
    const score100 = Math.round((correctCount / questions.length) * 100);

    const byType =
      subject === 'pjok'
        ? [
            {
              label: 'Pilihan Ganda (1–20)',
              total: 20,
              correct: questions.slice(0, 20).filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length,
            },
            {
              label: 'Benar / Salah (21–30)',
              total: 10,
              correct: questions.slice(20, 30).filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length,
            },
            {
              label: 'PG Kompleks (31–40)',
              total: 10,
              correct: questions.slice(30, 40).filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length,
            },
          ]
        : [
            {
              label: 'Konsep & Berpikir Sejarah (1–11)',
              total: 11,
              correct: questions.slice(0, 11).filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length,
            },
            {
              label: 'Penelitian & Historiografi (12–17)',
              total: 6,
              correct: questions.slice(11, 17).filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length,
            },
            {
              label: 'Hindu-Buddha & Kerajaan (18–40)',
              total: 23,
              correct: questions.slice(17, 40).filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length,
            },
          ];

    const topics = Object.keys(topicLabels);

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Laporan Hasil Simulasi Ujian {meta.mataPelajaran} Kelas X/E
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Nilai Akhir: <span className="font-mono tabular-nums text-sky-600">{score100}</span> / 100
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Jawaban benar tepat sebanyak{' '}
                <span className="font-mono font-semibold tabular-nums text-slate-900">{correctCount}</span> dari{' '}
                <span className="font-mono font-semibold tabular-nums text-slate-900">40</span> soal kisi-kisi.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartExam}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 active:scale-[0.98] md:w-auto whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Simulasi Ujian</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 md:grid-cols-3 md:gap-4">
            {byType.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-medium text-slate-500">{item.label}</div>
                <div className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
                  {item.correct} / {item.total}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {topics.map((t) => {
              const subset = questions.filter((q) => q.topic === t);
              const ok = subset.filter((q) => areExactEqual(answers[q.id], q.correctAnswers)).length;
              return (
                <div key={t} className="rounded-xl border border-slate-200 p-3">
                  <div className="truncate text-xs text-slate-500">{topicLabels[t]}</div>
                  <div className="mt-1 font-mono text-sm font-bold tabular-nums text-slate-900">
                    {ok}/{subset.length} Benar
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Pembahasan Lengkap 40 Soal Sesuai Kisi-Kisi
          </h3>
          {questions.map((q) => {
            const chosen = answers[q.id] || [];
            const isCorrect = areExactEqual(chosen, q.correctAnswers);
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-medium text-slate-500">
                    Soal #{q.id} · {q.topicLabel} · Level {q.cognitiveLevel}
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    <span>{isCorrect ? 'Benar' : 'Salah / Belum Dijawab'}</span>
                  </div>
                </div>

                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900">{q.prompt}</p>

                <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <span className="font-semibold text-slate-700">Jawaban Anda: </span>
                    <span className="text-slate-600">
                      {chosen.length > 0
                        ? chosen.map((idx) => q.options[idx]).join('; ')
                        : 'Tidak dijawab'}
                    </span>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-3">
                    <span className="font-semibold text-emerald-900">Kunci Jawaban: </span>
                    <span className="text-emerald-800">
                      {q.correctAnswers.map((idx) => q.options[idx]).join('; ')}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">Pembahasan:</span> {q.explanation}
                </p>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => onOpenVideoChapter(q.chapterIndex)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700"
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>Putar Penjelasan di Motion Video</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const chosenForCurrent = answers[currentQuestion.id] || [];
  const isFlagged = flagged.includes(currentQuestion.id);
  const typeTag =
    currentQuestion.type === 'pg'
      ? 'Pilihan Ganda'
      : currentQuestion.type === 'bs'
      ? 'Benar / Salah'
      : 'PG Kompleks (Centang semua yang benar)';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div className="text-xs font-medium text-slate-500">
            Soal <span className="font-mono font-bold tabular-nums text-slate-900">{currentQuestion.id}/40</span> · {typeTag} · {currentQuestion.cognitiveLevel}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleToggleFlag(currentQuestion.id)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
            </button>

            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-slate-900 sm:text-sm">
              <Clock className="h-4 w-4 text-sky-600" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3.5">
          <div className="text-xs leading-relaxed text-slate-500">
            Indikator Kisi-Kisi: {currentQuestion.indicator}
          </div>
          <h3 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
            {currentQuestion.prompt}
          </h3>
          {currentQuestion.visualAid === 'chest_pass' && <ChestPassDiagram />}
          {currentQuestion.visualAid === 'start_medium' && <StartMediumDiagram />}
        </div>

        <div className="mt-5 space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const selected = chosenForCurrent.includes(idx);
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex min-h-[52px] w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all active:scale-[0.99] sm:p-4 ${
                  selected
                    ? 'border-sky-600 bg-sky-50 text-sky-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 font-mono text-xs font-semibold">
                  {currentQuestion.type === 'pgk'
                    ? selected
                      ? '✓'
                      : ''
                    : currentQuestion.type === 'bs'
                    ? idx === 0
                      ? 'B'
                      : 'S'
                    : OPTION_LETTERS[idx]}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="min-h-[48px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 active:scale-[0.98] sm:text-sm whitespace-nowrap shrink-0"
          >
            Sebelumnya
          </button>

          <button
            type="button"
            onClick={() => setShowMobileSheet(true)}
            className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 active:scale-[0.98] lg:hidden whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="h-4 w-4 text-sky-600" />
            <span className="font-mono tabular-nums">{answeredCount}/40</span>
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
              className="min-h-[48px] rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 active:scale-[0.98] sm:text-sm whitespace-nowrap shrink-0"
            >
              Berikutnya
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="min-h-[48px] rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] sm:text-sm whitespace-nowrap shrink-0"
            >
              Kumpulkan
            </button>
          )}
        </div>
      </div>

      <aside className="hidden lg:block lg:col-span-4 space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900">Navigasi Nomor Soal</h4>
            <p className="text-xs text-slate-500">
              Terjawab <span className="font-mono font-semibold tabular-nums">{answeredCount}/40</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            className="min-h-[40px] rounded-xl bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
          >
            Selesai
          </button>
        </div>

        {renderNumberGroups(() => {})}
      </aside>

      {showMobileSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={() => setShowMobileSheet(false)}
        >
          <div
            className="max-h-[82vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 pb-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300" aria-hidden="true" />
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-display text-base font-bold text-slate-900">Daftar Nomor Soal</h4>
                <p className="text-xs text-slate-500">
                  Terjawab <span className="font-mono font-semibold tabular-nums">{answeredCount}/40</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowMobileSheet(false)}
                aria-label="Tutup daftar soal"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderNumberGroups(() => setShowMobileSheet(false))}

            <div className="mt-6 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                className="min-h-[48px] w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white active:scale-[0.98]"
              >
                Selesai &amp; Kumpulkan Ujian
              </button>
            </div>
          </div>
        </div>
      )}

      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4">
          <div className="w-full rounded-t-3xl border border-slate-200 bg-white p-6 shadow-xl sm:max-w-md sm:rounded-2xl">
            <h3 className="font-display text-lg font-bold text-slate-900">Kumpulkan Jawaban Ujian?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Kamu telah menjawab <span className="font-mono font-semibold tabular-nums">{answeredCount}</span> dari{' '}
              <span className="font-mono font-semibold tabular-nums">40</span> soal. Setelah dikumpulkan, kamu langsung melihat nilai dan pembahasan lengkap.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-[48px] rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                className="min-h-[48px] rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
