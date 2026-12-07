import React, { useMemo, useState } from 'react';
import { CheckCircle2, PlayCircle, RotateCcw, XCircle } from 'lucide-react';
import {
  EXAM_QUESTIONS,
  QuestionType,
  TOPIC_LABELS,
} from '../../data/pjokData';
import {
  SEJARAH_QUESTIONS,
  SEJARAH_TOPIC_LABELS,
} from '../../data/sejarahData';
import { ChestPassDiagram, StartMediumDiagram } from '../diagrams/QuestionDiagrams';
import { soundFx } from '../../utils/soundFx';
import { SubjectId } from '../motion/MotionVideoPlayer';

interface QuickQuizViewProps {
  subject: SubjectId;
  initialTopic?: string;
  onOpenVideoChapter: (chapterIndex: number) => void;
}

interface GenericQuestion {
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

function areArraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((val, idx) => val === sb[idx]);
}

export const QuickQuizView: React.FC<QuickQuizViewProps> = ({
  subject,
  initialTopic = 'all',
  onOpenVideoChapter,
}) => {
  const allQuestions: GenericQuestion[] = subject === 'sejarah' ? SEJARAH_QUESTIONS : EXAM_QUESTIONS;
  const topicLabels: Record<string, string> = subject === 'sejarah' ? SEJARAH_TOPIC_LABELS : TOPIC_LABELS;

  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [selectedType, setSelectedType] = useState<QuestionType | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [started, setStarted] = useState(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [history, setHistory] = useState<Array<{ question: GenericQuestion; chosen: number[]; isCorrect: boolean }>>([]);
  const [finished, setFinished] = useState(false);

  const filteredPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (selectedTopic !== 'all' && q.topic !== selectedTopic) return false;
      if (subject === 'pjok' && selectedType !== 'all' && q.type !== selectedType) return false;
      return true;
    });
  }, [allQuestions, selectedTopic, selectedType, subject]);

  const quizQuestions = useMemo(() => {
    return filteredPool.slice(0, Math.min(questionCount, filteredPool.length));
  }, [filteredPool, questionCount]);

  const currentQuestion = quizQuestions[currentIdx];

  const handleStart = () => {
    if (quizQuestions.length === 0) return;
    setStarted(true);
    setCurrentIdx(0);
    setSelectedAnswers([]);
    setChecked(false);
    setHistory([]);
    setFinished(false);
    soundFx.playKineticPop(0);
  };

  const handleSelectOption = (optIdx: number) => {
    if (checked || !currentQuestion) return;
    if (currentQuestion.type === 'pgk') {
      setSelectedAnswers((prev) =>
        prev.includes(optIdx) ? prev.filter((i) => i !== optIdx) : [...prev, optIdx]
      );
    } else {
      setSelectedAnswers([optIdx]);
    }
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || selectedAnswers.length === 0 || checked) return;
    const isCorrect = areArraysEqual(selectedAnswers, currentQuestion.correctAnswers);
    setChecked(true);
    setHistory((prev) => [...prev, { question: currentQuestion, chosen: selectedAnswers, isCorrect }]);
    if (isCorrect) {
      soundFx.playSuccessChime();
    } else {
      soundFx.playErrorTone();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswers([]);
      setChecked(false);
    } else {
      setFinished(true);
    }
  };

  if (!started) {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-5">
          <div className="text-xs font-medium text-slate-500">
            Latihan Interaktif {subject === 'sejarah' ? 'Sejarah' : 'PJOK'} · Umpan Balik Langsung &amp; Pembahasan Kisi-Kisi
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Pengaturan Kuis Cepat {subject === 'sejarah' ? 'Sejarah' : 'PJOK'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Pilih materi dari kisi-kisi {subject === 'sejarah' ? 'Sejarah Kelas X/E' : 'PJOK Kelas X/E'} untuk berlatih secara bertahap sebelum simulasi ujian 40 soal.
          </p>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Pilih Topik Materi</label>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedTopic('all')}
                className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 ${
                  selectedTopic === 'all'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Semua Materi (40 Soal)
              </button>
              {Object.keys(topicLabels).map((topicKey) => (
                <button
                  key={topicKey}
                  type="button"
                  onClick={() => setSelectedTopic(topicKey)}
                  className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 ${
                    selectedTopic === topicKey
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {topicLabels[topicKey]}
                </button>
              ))}
            </div>
          </div>

          {subject === 'pjok' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700">Bentuk Soal</label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'Semua Bentuk' },
                  { id: 'pg', label: 'Pilihan Ganda (1–20)' },
                  { id: 'bs', label: 'Benar / Salah (21–30)' },
                  { id: 'pgk', label: 'PG Kompleks (31–40)' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedType(t.id as QuestionType | 'all')}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 ${
                      selectedType === t.id
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700">Jumlah Soal Latihan</label>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
              {[5, 10, 15, 40].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt)}
                  className={`min-h-[44px] rounded-xl border px-4 py-2 font-mono text-xs font-semibold tabular-nums transition-colors active:scale-[0.98] ${
                    questionCount === cnt
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cnt === 40 ? 'Semua Tersedia' : `${cnt} Soal`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-600">
              Tersedia <span className="font-mono font-semibold tabular-nums text-slate-900">{quizQuestions.length}</span> soal sesuai filter yang dipilih.
            </div>
            <button
              type="button"
              onClick={handleStart}
              disabled={quizQuestions.length === 0}
              className="min-h-[48px] w-full rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98] sm:w-auto whitespace-nowrap shrink-0"
            >
              Mulai Kuis Cepat
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const correctCount = history.filter((h) => h.isCorrect).length;
    const scorePct = Math.round((correctCount / Math.max(history.length, 1)) * 100);

    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Hasil Kuis Cepat {subject === 'sejarah' ? 'Sejarah' : 'PJOK'}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                Skor Latihan: <span className="font-mono tabular-nums text-sky-600">{scorePct}%</span>
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Kamu menjawab benar <span className="font-semibold text-slate-900">{correctCount}</span> dari{' '}
                <span className="font-semibold text-slate-900">{history.length}</span> soal sesuai indikator kisi-kisi.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Ubah Filter</span>
              </button>
              <button
                type="button"
                onClick={handleStart}
                className="min-h-[48px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Ulangi Kuis
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {history.map(({ question, isCorrect }) => (
            <div key={question.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-medium text-slate-500">
                  Kisi-Kisi #{question.id} · {question.topicLabel} · Level {question.cognitiveLevel}
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                    isCorrect ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <span>{isCorrect ? 'Benar' : 'Perlu Dipelajari Lagi'}</span>
                </div>
              </div>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900">{question.prompt}</p>
              <p className="mt-2 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">Pembahasan:</span> {question.explanation}
              </p>
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => onOpenVideoChapter(question.chapterIndex)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>Tonton Penjelasan Materi di Motion Video</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const isCorrectNow = checked && areArraysEqual(selectedAnswers, currentQuestion.correctAnswers);
  const typeLabel =
    currentQuestion.type === 'pg'
      ? 'Pilihan Ganda'
      : currentQuestion.type === 'bs'
      ? 'Benar / Salah'
      : 'PG Kompleks (Pilih > 1)';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div className="text-xs font-medium text-slate-500">
            Soal <span className="font-mono tabular-nums">{currentIdx + 1}/{quizQuestions.length}</span> · #{currentQuestion.id} · {typeLabel} · {currentQuestion.cognitiveLevel}
          </div>
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="min-h-[36px] px-2 text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            Keluar
          </button>
        </div>

        <div className="mt-4 space-y-3.5">
          <div className="text-xs leading-relaxed text-slate-500">{currentQuestion.indicator}</div>
          <h3 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
            {currentQuestion.prompt}
          </h3>

          {currentQuestion.visualAid === 'chest_pass' && <ChestPassDiagram />}
          {currentQuestion.visualAid === 'start_medium' && <StartMediumDiagram />}
        </div>

        <div className="mt-5 space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedAnswers.includes(idx);
            const isRightAnswer = currentQuestion.correctAnswers.includes(idx);

            let styleClass = 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
            if (!checked && isSelected) {
              styleClass = 'border-sky-600 bg-sky-50 text-sky-950';
            } else if (checked) {
              if (isRightAnswer) {
                styleClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
              } else if (isSelected && !isRightAnswer) {
                styleClass = 'border-red-500 bg-red-50 text-red-950';
              } else {
                styleClass = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={checked}
                onClick={() => handleSelectOption(idx)}
                className={`flex min-h-[52px] w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all active:scale-[0.99] sm:p-4 ${styleClass}`}
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 font-mono text-xs font-semibold">
                  {currentQuestion.type === 'pgk'
                    ? isSelected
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

        {checked && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              isCorrectNow
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-red-200 bg-red-50 text-red-950'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold">
              {isCorrectNow ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                  <span>Jawaban Benar!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-red-700" />
                  <span>Kurang Tepat — Simak Pembahasan</span>
                </>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed">{currentQuestion.explanation}</p>
            <button
              type="button"
              onClick={() => onOpenVideoChapter(currentQuestion.chapterIndex)}
              className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold underline underline-offset-2"
            >
              <PlayCircle className="h-4 w-4" />
              <span>Lihat Penjelasan di Motion Video</span>
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
          {!checked ? (
            <button
              type="button"
              disabled={selectedAnswers.length === 0}
              onClick={handleCheckAnswer}
              className="min-h-[48px] w-full rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98] sm:w-auto whitespace-nowrap shrink-0"
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[48px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] sm:w-auto whitespace-nowrap shrink-0"
            >
              {currentIdx + 1 < quizQuestions.length ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
