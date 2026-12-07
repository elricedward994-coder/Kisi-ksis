import { useState } from 'react';
import {
  ClipboardCheck,
  Film,
  ListChecks,
  Zap,
} from 'lucide-react';
import { KISI_KISI_META } from './data/pjokData';
import { SEJARAH_META } from './data/sejarahData';
import { MotionVideoPlayer, SubjectId } from './components/motion/MotionVideoPlayer';
import { QuickQuizView } from './components/assessment/QuickQuizView';
import { OfficialExamView } from './components/assessment/OfficialExamView';
import { KisiKisiView } from './components/blueprint/KisiKisiView';

type AppTab = 'video' | 'quiz' | 'exam' | 'blueprint';

export default function App() {
  const [subject, setSubject] = useState<SubjectId>('sejarah');
  const [activeTab, setActiveTab] = useState<AppTab>('video');
  const [videoChapterIdx, setVideoChapterIdx] = useState<number>(0);
  const [quizTopic, setQuizTopic] = useState<string>('all');
  const [examJumpQuestionId, setExamJumpQuestionId] = useState<number | null>(null);

  const activeMeta = subject === 'sejarah' ? SEJARAH_META : KISI_KISI_META;
  const subjectName = subject === 'sejarah' ? 'Sejarah' : 'PJOK';

  const handleSubjectChange = (nextSubject: SubjectId) => {
    if (nextSubject === subject) return;
    setSubject(nextSubject);
    setVideoChapterIdx(0);
    setQuizTopic('all');
    setExamJumpQuestionId(null);
  };

  const handleOpenVideoChapter = (chapterIndex: number) => {
    setVideoChapterIdx(chapterIndex);
    setActiveTab('video');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeChapter = (topic: string) => {
    setQuizTopic(topic === 'strategi' ? 'all' : topic);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (questionId: number) => {
    setExamJumpQuestionId(questionId);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: AppTab; label: string; mobileLabel: string; icon: typeof Film }> = [
    { id: 'video', label: 'Motion Video', mobileLabel: 'Video', icon: Film },
    { id: 'quiz', label: 'Kuis Cepat', mobileLabel: 'Kuis', icon: Zap },
    { id: 'exam', label: 'Simulasi Ujian', mobileLabel: 'Ujian', icon: ClipboardCheck },
    { id: 'blueprint', label: 'Kisi-Kisi', mobileLabel: 'Kisi-Kisi', icon: ListChecks },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: Compact non-sticky on mobile (bottom bar handles thumb nav), 3-Zone sticky on desktop */}
      <header className="md:sticky md:top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 md:h-auto md:py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Studio Kelas X
          </button>

          {/* Zone 2: 4 single-line text nav links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-b-2 border-sky-600 text-slate-900 font-semibold'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('exam')}
              className="min-h-[40px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              Mulai Ujian
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace (Extra bottom padding on mobile so fixed bottom tab bar never covers content) */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-3.5 pt-4 pb-24 sm:px-6 sm:pt-6 md:pb-8">
        <section className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 sm:gap-2 sm:text-xs">
              <span>{activeMeta.jenisSekolah}</span>
              <span aria-hidden="true">·</span>
              <span>{activeMeta.kurikulum}</span>
              <span aria-hidden="true">·</span>
              <span>Kelas {activeMeta.kelasFase}</span>
              <span aria-hidden="true">·</span>
              <span>TP {activeMeta.tahunPelajaran}</span>
            </div>

            <h1
              className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {activeTab === 'video' && `Motion Graphic Materi ${subjectName} Interaktif`}
              {activeTab === 'quiz' && `Kuis Cepat ${subjectName} Per Indikator`}
              {activeTab === 'exam' && `Simulasi Ujian ${subjectName} 40 Soal`}
              {activeTab === 'blueprint' && `Pemetaan Kisi-Kisi Soal ${subjectName}`}
            </h1>
          </div>

          {/* Subject Segmented Switcher */}
          <div
            role="group"
            aria-label="Pilih mata pelajaran"
            className="inline-flex w-full shrink-0 items-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs sm:w-auto"
          >
            {(
              [
                { id: 'sejarah', label: 'Sejarah', sub: '40 Kisi-Kisi' },
                { id: 'pjok', label: 'PJOK', sub: '40 Kisi-Kisi' },
              ] as const
            ).map((item) => {
              const selected = subject === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSubjectChange(item.id)}
                  aria-pressed={selected}
                  className={`flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] sm:flex-initial ${
                    selected
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[10px] font-medium ${
                      selected ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {item.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {activeTab === 'video' && (
          <MotionVideoPlayer
            subject={subject}
            activeChapterIndex={videoChapterIdx}
            onChapterChange={setVideoChapterIdx}
            onPracticeChapter={handlePracticeChapter}
            onJumpToQuestion={handleJumpToQuestion}
          />
        )}

        {activeTab === 'quiz' && (
          <QuickQuizView
            key={`${subject}-${quizTopic}`}
            subject={subject}
            initialTopic={quizTopic}
            onOpenVideoChapter={handleOpenVideoChapter}
          />
        )}

        {activeTab === 'exam' && (
          <OfficialExamView
            key={subject}
            subject={subject}
            initialQuestionId={examJumpQuestionId}
            onClearInitialQuestion={() => setExamJumpQuestionId(null)}
            onOpenVideoChapter={handleOpenVideoChapter}
          />
        )}

        {activeTab === 'blueprint' && (
          <KisiKisiView
            key={subject}
            subject={subject}
            onOpenVideoChapter={handleOpenVideoChapter}
            onOpenQuestion={handleJumpToQuestion}
          />
        )}
      </main>

      {/* Quiet Institutional Footer (Desktop & below scroll on mobile) */}
      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            {activeMeta.mataPelajaran} · Kelas {activeMeta.kelasFase} · {activeMeta.jumlahSoal} Soal ({activeMeta.alokasiWaktuMenit} Menit)
          </div>
          <div>
            Disusun sesuai Pemetaan &amp; Kisi-Kisi {subjectName} ({activeMeta.tanggalDokumen})
          </div>
        </div>
      </footer>

      {/* Fixed Smartphone Bottom Tab Bar (Thumb-Zone Ergonomics, <= 15% Mobile Sticky Height) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden"
        aria-label="Navigasi bawah ponsel"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex min-h-[48px] flex-col items-center justify-center transition-colors active:scale-[0.95] ${
                  active ? 'text-sky-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 1.9} />
                <span className={`mt-1 text-[11px] tracking-tight ${active ? 'font-bold' : 'font-medium'}`}>
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
