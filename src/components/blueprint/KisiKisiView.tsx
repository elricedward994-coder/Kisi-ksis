import React, { useMemo, useState } from 'react';
import { PlayCircle, Search } from 'lucide-react';
import {
  EXAM_QUESTIONS,
  KISI_KISI_META,
  QuestionType,
} from '../../data/pjokData';
import {
  SEJARAH_META,
  SEJARAH_QUESTIONS,
  SEJARAH_TOPIC_LABELS,
} from '../../data/sejarahData';
import { SubjectId } from '../motion/MotionVideoPlayer';

interface KisiKisiViewProps {
  subject: SubjectId;
  onOpenVideoChapter: (chapterIndex: number) => void;
  onOpenQuestion: (questionId: number) => void;
}

export const KisiKisiView: React.FC<KisiKisiViewProps> = ({
  subject,
  onOpenVideoChapter,
  onOpenQuestion,
}) => {
  const [search, setSearch] = useState('');
  const [filterKey, setFilterKey] = useState<string>('all');

  const items = subject === 'sejarah' ? SEJARAH_QUESTIONS : EXAM_QUESTIONS;

  const filterTabs =
    subject === 'sejarah'
      ? [
          { id: 'all', label: 'Semua (40)' },
          { id: 'konsep', label: 'Konsep & Berpikir' },
          { id: 'penelitian', label: 'Penelitian' },
          { id: 'hindubuddha', label: 'Teori Hindu-Buddha' },
          { id: 'kerajaan_awal', label: 'Kerajaan Awal' },
          { id: 'singasari_majapahit', label: 'Singasari–Majapahit' },
        ]
      : [
          { id: 'all', label: 'Semua (40)' },
          { id: 'pg', label: 'PG (1–20)' },
          { id: 'bs', label: 'B/S (21–30)' },
          { id: 'pgk', label: 'PGK (31–40)' },
        ];

  const rows = useMemo(() => {
    const qLower = search.trim().toLowerCase();
    return items.filter((item) => {
      if (filterKey !== 'all') {
        if (subject === 'sejarah') {
          if (item.topic !== filterKey) return false;
        } else {
          if (item.type !== (filterKey as QuestionType)) return false;
        }
      }
      if (!qLower) return true;
      return (
        item.topicLabel.toLowerCase().includes(qLower) ||
        item.competency.toLowerCase().includes(qLower) ||
        item.indicator.toLowerCase().includes(qLower) ||
        String(item.id) === qLower
      );
    });
  }, [items, search, filterKey, subject]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500">
              {subject === 'sejarah' ? SEJARAH_META.jenisSekolah : KISI_KISI_META.jenisSekolah} ·{' '}
              {subject === 'sejarah' ? SEJARAH_META.kurikulum : KISI_KISI_META.kurikulum} · TP{' '}
              {subject === 'sejarah' ? SEJARAH_META.tahunPelajaran : KISI_KISI_META.tahunPelajaran}
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Pemetaan &amp; Kisi-Kisi {subject === 'sejarah' ? 'Sejarah' : 'PJOK'} Kelas X / E
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {subject === 'sejarah' ? SEJARAH_META.bentukSoal : KISI_KISI_META.bentukSoal}
            </p>
          </div>
          {subject === 'pjok' ? (
            <div className="text-xs text-slate-500 md:text-right">
              <div>{KISI_KISI_META.tanggalDokumen}</div>
              <div className="mt-0.5 font-medium text-slate-700">Penulis: {KISI_KISI_META.penulis}</div>
              <div>Kepala Sekolah: {KISI_KISI_META.kepalaSekolah}</div>
            </div>
          ) : (
            <div className="text-xs text-slate-500 md:text-right">
              <div>{SEJARAH_META.tanggalDokumen}</div>
              <div className="mt-0.5 font-medium text-slate-700">40 Indikator Kisi-Kisi</div>
              <div>{Object.keys(SEJARAH_TOPIC_LABELS).length} Rumpun Materi</div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-xl bg-slate-100 p-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterKey(tab.id)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filterKey === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari materi, indikator, atau nomor..."
              aria-label="Cari kisi-kisi"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* Mobile Card List */}
      <div className="space-y-3 md:hidden">
        {rows.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-mono font-bold tabular-nums text-slate-900">
                Nomor {item.id} · Level {item.cognitiveLevel}
              </span>
              <span>
                {item.type === 'pg'
                  ? 'Pilihan Ganda'
                  : item.type === 'bs'
                  ? 'Benar / Salah'
                  : 'PG Kompleks'}
              </span>
            </div>

            <div className="mt-1.5 text-xs font-semibold text-sky-700">{item.topicLabel}</div>
            <p className="mt-1 text-sm font-medium leading-snug text-slate-900">{item.indicator}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.competency}</p>

            <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => onOpenVideoChapter(item.chapterIndex)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 active:scale-[0.98]"
              >
                <PlayCircle className="h-4 w-4 text-sky-600" />
                <span>Tonton Video</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenQuestion(item.id)}
                className="min-h-[44px] rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white active:scale-[0.98]"
              >
                Kerjakan Soal #{item.id}
              </button>
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Tidak ada butir kisi-kisi yang cocok dengan pencarian Anda.
          </div>
        )}
      </div>

      {/* Desktop 5-Column Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3.5 w-16">No.</th>
                <th className="px-4 py-3.5 w-56">Konten / Materi</th>
                <th className="px-4 py-3.5">Kompetensi &amp; Indikator Soal</th>
                <th className="px-4 py-3.5 w-20">Level</th>
                <th className="px-4 py-3.5 w-44 text-right">Tautan Belajar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3.5 align-top font-mono text-xs font-bold tabular-nums text-slate-900">
                    {item.id}
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs font-semibold text-slate-800">
                    {item.topicLabel}
                    <div className="mt-1 font-normal text-slate-500">
                      {item.type === 'pg'
                        ? 'Pilihan Ganda'
                        : item.type === 'bs'
                        ? 'Benar / Salah'
                        : 'PG Kompleks'}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <div className="text-xs font-medium text-slate-900">{item.indicator}</div>
                    <div className="mt-1 text-xs text-slate-500">{item.competency}</div>
                  </td>
                  <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold tabular-nums text-slate-700">
                    {item.cognitiveLevel}
                  </td>
                  <td className="px-4 py-3.5 align-top text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenVideoChapter(item.chapterIndex)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-300 hover:text-sky-700 whitespace-nowrap shrink-0"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        <span>Video</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuestion(item.id)}
                        className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        Soal #{item.id}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                    Tidak ada butir kisi-kisi yang cocok dengan pencarian Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
