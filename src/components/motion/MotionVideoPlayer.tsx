import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MOTION_CHAPTERS, MotionChapter } from '../../data/motionChapters';
import {
  estimateSpeechDurationSec,
  soundFx,
  speakNarration,
  stopNarration,
} from '../../utils/soundFx';
import { MotionStageCanvas } from './MotionStageCanvas';
import { ChapterVisuals } from './ChapterVisuals';

interface MotionVideoPlayerProps {
  activeChapterIndex: number;
  onChapterChange: (index: number) => void;
  onPracticeChapter: (topic: MotionChapter['topic']) => void;
  onJumpToQuestion: (questionId: number) => void;
}

interface SentenceSegment {
  text: string;
  startChar: number;
  endChar: number;
}

function segmentNarration(text: string): SentenceSegment[] {
  const regex = /[^.!?]+[.!?]*/g;
  const segments: SentenceSegment[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const raw = match[0].trim();
    if (!raw) continue;
    const startChar = match.index + match[0].indexOf(raw);
    segments.push({
      text: raw,
      startChar,
      endChar: startChar + raw.length,
    });
  }
  return segments.length > 0 ? segments : [{ text, startChar: 0, endChar: text.length }];
}

export const MotionVideoPlayer: React.FC<MotionVideoPlayerProps> = ({
  activeChapterIndex,
  onChapterChange,
  onPracticeChapter,
  onJumpToQuestion,
}) => {
  const [beatIndex, setBeatIndex] = useState(0);
  const [beatElapsed, setBeatElapsed] = useState(0);
  const [speechCharIndex, setSpeechCharIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const speechStateRef = useRef<'speaking' | 'finished' | 'unavailable'>('unavailable');
  const advanceTimeoutRef = useRef<number | null>(null);

  const chapter = MOTION_CHAPTERS[activeChapterIndex] || MOTION_CHAPTERS[0];
  const beat = chapter.beats[beatIndex] || chapter.beats[0];

  const sentenceSegments = useMemo(() => segmentNarration(beat.narration), [beat.narration]);

  // Realistic duration based on Indonesian speech speed so scrubber and muted mode match voiceover length
  const effectiveBeatDuration = useMemo(
    () => Math.max(beat.durationSec, estimateSpeechDurationSec(beat.narration, speed)),
    [beat.durationSec, beat.narration, speed]
  );

  // Synchronize active subtitle sentence using real speech boundary charIndex when available, else elapsed progress
  const activeSentenceIdx = useMemo(() => {
    if (sentenceSegments.length <= 1) return 0;
    if (speechCharIndex !== null) {
      const idx = sentenceSegments.findIndex(
        (seg) => speechCharIndex >= seg.startChar && speechCharIndex <= seg.endChar + 2
      );
      if (idx !== -1) return idx;
    }
    const progress = Math.min(Math.max(beatElapsed / Math.max(effectiveBeatDuration, 1), 0), 0.999);
    return Math.min(
      sentenceSegments.length - 1,
      Math.floor(progress * sentenceSegments.length)
    );
  }, [sentenceSegments, speechCharIndex, beatElapsed, effectiveBeatDuration]);

  const flatBeats = useMemo(() => {
    let acc = 0;
    const list: Array<{
      chapterIdx: number;
      beatIdx: number;
      startSec: number;
      durationSec: number;
      title: string;
    }> = [];
    MOTION_CHAPTERS.forEach((ch, cIdx) => {
      ch.beats.forEach((b, bIdx) => {
        const dur = Math.max(b.durationSec, estimateSpeechDurationSec(b.narration, speed));
        list.push({
          chapterIdx: cIdx,
          beatIdx: bIdx,
          startSec: acc,
          durationSec: dur,
          title: b.label,
        });
        acc += dur;
      });
    });
    return { items: list, totalSec: acc };
  }, [speed]);

  const currentGlobalElapsed = useMemo(() => {
    const match = flatBeats.items.find(
      (item) => item.chapterIdx === activeChapterIndex && item.beatIdx === beatIndex
    );
    return (match ? match.startSec : 0) + beatElapsed;
  }, [flatBeats, activeChapterIndex, beatIndex, beatElapsed]);

  const advanceToNextBeat = useCallback(() => {
    if (beatIndex + 1 < chapter.beats.length) {
      setBeatIndex((b) => b + 1);
      setBeatElapsed(0);
      setSpeechCharIndex(null);
    } else if (activeChapterIndex + 1 < MOTION_CHAPTERS.length) {
      onChapterChange(activeChapterIndex + 1);
      setBeatIndex(0);
      setBeatElapsed(0);
      setSpeechCharIndex(null);
    } else {
      setIsPlaying(false);
    }
  }, [beatIndex, chapter.beats.length, activeChapterIndex, onChapterChange]);

  useEffect(() => {
    setBeatIndex(0);
    setBeatElapsed(0);
    setSpeechCharIndex(null);
  }, [activeChapterIndex]);

  // Trigger SFX & Narrator with completion listener so speech is NEVER cut off mid-sentence
  useEffect(() => {
    soundFx.enabled = sfxEnabled;
    if (advanceTimeoutRef.current) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }

    if (isPlaying) {
      soundFx.playTransitionWhoosh();
      setSpeechCharIndex(null);

      if (voiceEnabled) {
        speechStateRef.current = 'speaking';
        speakNarration(beat.narration, speed, true, {
          onCharIndex: (charIdx) => {
            setSpeechCharIndex(charIdx);
          },
          onEnd: () => {
            speechStateRef.current = 'finished';
            // Hold briefly (650ms) after the narrator finishes the final word, then advance smoothly
            advanceTimeoutRef.current = window.setTimeout(() => {
              advanceToNextBeat();
            }, 650);
          },
          onUnavailable: () => {
            speechStateRef.current = 'unavailable';
          },
        });
      } else {
        speechStateRef.current = 'unavailable';
        stopNarration();
      }
    } else {
      speechStateRef.current = 'unavailable';
      stopNarration();
    }

    return () => {
      if (advanceTimeoutRef.current) {
        window.clearTimeout(advanceTimeoutRef.current);
        advanceTimeoutRef.current = null;
      }
      stopNarration();
    };
  }, [activeChapterIndex, beatIndex, isPlaying, voiceEnabled, speed, sfxEnabled, beat.narration, advanceToNextBeat]);

  // Playback progress timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setBeatElapsed((prev) => {
        const next = prev + 0.1 * speed;
        // While narrator is actively speaking, NEVER force-advance; cap progress just shy of end until onEnd fires!
        if (voiceEnabled && speechStateRef.current === 'speaking') {
          return Math.min(next, Math.max(effectiveBeatDuration - 0.5, 0.5));
        }
        // If narrator already finished and scheduled advance, keep capped cleanly
        if (voiceEnabled && speechStateRef.current === 'finished') {
          return effectiveBeatDuration;
        }
        // Fallback when voiceover is muted or unavailable in browser
        if (next >= effectiveBeatDuration) {
          advanceToNextBeat();
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, speed, effectiveBeatDuration, voiceEnabled, advanceToNextBeat]);

  // Lock body scroll & handle Escape key in fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [isFullscreen]);

  const handleTogglePlay = () => {
    if (!isPlaying) {
      soundFx.playKineticPop(1);
    }
    setIsPlaying((p) => !p);
  };

  const handleRestart = () => {
    onChapterChange(0);
    setBeatIndex(0);
    setBeatElapsed(0);
    setSpeechCharIndex(null);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetSec = Number(e.target.value);
    const found =
      flatBeats.items.find(
        (item) => targetSec >= item.startSec && targetSec <= item.startSec + item.durationSec
      ) || flatBeats.items[flatBeats.items.length - 1];

    if (found) {
      if (found.chapterIdx !== activeChapterIndex) {
        onChapterChange(found.chapterIdx);
      }
      setBeatIndex(found.beatIdx);
      setBeatElapsed(Math.max(0, targetSec - found.startSec));
      setSpeechCharIndex(null);
    }
  };

  const handlePrevBeat = () => {
    setSpeechCharIndex(null);
    if (beatIndex > 0) {
      setBeatIndex(beatIndex - 1);
      setBeatElapsed(0);
    } else if (activeChapterIndex > 0) {
      const prevCh = MOTION_CHAPTERS[activeChapterIndex - 1];
      onChapterChange(activeChapterIndex - 1);
      setBeatIndex(prevCh.beats.length - 1);
      setBeatElapsed(0);
    }
  };

  const handleNextBeat = () => {
    setSpeechCharIndex(null);
    if (beatIndex + 1 < chapter.beats.length) {
      setBeatIndex(beatIndex + 1);
      setBeatElapsed(0);
    } else if (activeChapterIndex + 1 < MOTION_CHAPTERS.length) {
      onChapterChange(activeChapterIndex + 1);
      setBeatIndex(0);
      setBeatElapsed(0);
    }
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (window.innerWidth >= 768 && stageWrapperRef.current?.requestFullscreen) {
        stageWrapperRef.current.requestFullscreen().catch(() => {});
      }
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    }
  };

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Horizontal Swipeable Chapter Rail */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory rounded-2xl border border-slate-200 bg-white p-1.5 md:flex-wrap">
        {MOTION_CHAPTERS.map((ch, idx) => {
          const active = idx === activeChapterIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                onChapterChange(idx);
                setBeatIndex(0);
                setBeatElapsed(0);
                setSpeechCharIndex(null);
                soundFx.playKineticPop(0);
              }}
              className={`snap-start min-h-[44px] whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors active:scale-[0.98] ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}. {ch.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Responsive Layout */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 items-start">
        {/* Video Stage & Controls — Zero-scroll 100dvh flex layout in Fullscreen */}
        <div
          ref={stageWrapperRef}
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-slate-950 pb-safe'
              : 'lg:col-span-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm'
          }
        >
          {/* Animated Motion Stage */}
          <div
            className={`relative w-full overflow-hidden bg-slate-950 ${
              isFullscreen
                ? 'flex flex-1 min-h-0 flex-col justify-between gap-2 p-3 sm:p-6'
                : 'p-4 sm:p-6 md:aspect-[16/9] md:p-7'
            }`}
          >
            <MotionStageCanvas
              accentColor={chapter.accentColor}
              isPlaying={isPlaying}
              speed={speed}
              chapterIndex={activeChapterIndex}
            />

            {/* Top Stage Bar */}
            <div className="relative z-10 flex shrink-0 items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-300">
                <span style={{ color: chapter.accentColor }} className="font-mono font-semibold shrink-0">
                  {chapter.shortTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{beat.label}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <div className="flex items-center gap-1">
                  {chapter.beats.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      aria-label={`Lompat ke bagian ${b.label}`}
                      onClick={() => {
                        setBeatIndex(idx);
                        setBeatElapsed(0);
                        setSpeechCharIndex(null);
                      }}
                      className="flex min-h-[32px] items-center px-1"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          idx === beatIndex ? 'w-6 bg-white' : 'w-2.5 bg-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {isFullscreen && (
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label="Keluar layar penuh"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Keluar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Kinetic Typography + Vector Choreography */}
            <AnimatePresence mode="wait">
              <motion.div
                key={beat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`relative z-10 ${
                  isFullscreen
                    ? 'flex flex-1 min-h-0 flex-col gap-2 md:grid md:grid-cols-12 md:items-center md:gap-5'
                    : 'mt-2 grid grid-cols-1 items-center gap-3.5 md:mt-3 md:h-[calc(100%-2.75rem)] md:grid-cols-12 md:gap-5'
                }`}
              >
                <div className={`shrink-0 space-y-1.5 md:col-span-5 md:space-y-3`}>
                  <motion.h2
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.32, delay: 0.04 }}
                    className={`font-display font-bold leading-snug text-white ${
                      isFullscreen ? 'text-base sm:text-2xl lg:text-[26px]' : 'text-lg sm:text-2xl lg:text-[26px]'
                    }`}
                    style={{ textWrap: 'balance' }}
                  >
                    {beat.headline}
                  </motion.h2>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.28, delay: 0.1 }}
                    className={`rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[11px] font-medium text-sky-300 sm:px-3 sm:py-2 sm:text-xs ${
                      isFullscreen ? 'truncate md:whitespace-normal' : ''
                    }`}
                  >
                    {beat.highlightFormulaOrRule}
                  </motion.div>

                  {/* Equalizer hidden on narrow phone fullscreen to preserve maximum visual room */}
                  <div className={`items-center gap-2 ${isFullscreen ? 'hidden md:flex' : 'flex'}`}>
                    <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((bar) => (
                        <motion.span
                          key={bar}
                          className="w-1 rounded-full"
                          style={{ backgroundColor: chapter.accentColor }}
                          animate={
                            isPlaying
                              ? { height: ['4px', `${10 + ((bar * 5) % 9)}px`, '5px'] }
                              : { height: '4px' }
                          }
                          transition={{
                            duration: 0.55,
                            repeat: Infinity,
                            delay: bar * 0.1,
                            ease: 'easeInOut',
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      {isPlaying ? 'Motion Graphic Diputar' : 'Jeda · Tekan Putar'}
                    </span>
                  </div>
                </div>

                {/* Visual container scales down cleanly on small phone fullscreen with flex-1 min-h-0 */}
                <div
                  className={`flex items-center justify-center overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/65 p-1.5 sm:p-2 md:col-span-7 ${
                    isFullscreen ? 'flex-1 min-h-0 w-full md:h-full' : 'h-[215px] sm:h-[240px] md:h-full'
                  }`}
                >
                  <ChapterVisuals beatId={beat.id} isPlaying={isPlaying} speed={speed} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dedicated High-Readability Teleprompter Subtitle Bar */}
          {showSubtitles && (
            <div className="shrink-0 border-t border-slate-800 bg-slate-900/95 px-3.5 py-2.5 sm:px-5 sm:py-3.5">
              <div className="mx-auto flex max-w-3xl flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
                  <span>Subtitel Narasi</span>
                  <span className="font-mono tabular-nums">
                    {activeSentenceIdx + 1}/{sentenceSegments.length}
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${beat.id}-${activeSentenceIdx}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.18 }}
                    className={`font-medium leading-snug text-slate-50 ${
                      isFullscreen ? 'text-[13px] sm:text-base line-clamp-3' : 'text-sm sm:text-base leading-relaxed'
                    }`}
                  >
                    {sentenceSegments[activeSentenceIdx]?.text}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Compact Single-Row Transport Bar in Mobile Fullscreen */}
          <div className="shrink-0 border-t border-slate-800 bg-slate-900 px-3 py-2.5 text-slate-200 sm:px-4 sm:py-3">
            <div className="mb-2 flex items-center gap-2.5 sm:gap-3">
              <span className="font-mono text-[11px] tabular-nums text-slate-400 sm:text-xs">
                {formatTime(currentGlobalElapsed)}
              </span>
              <input
                type="range"
                min={0}
                max={flatBeats.totalSec}
                step={0.5}
                value={currentGlobalElapsed}
                onChange={handleScrub}
                aria-label="Garis waktu video motion graphic"
                className="h-2.5 flex-1 cursor-pointer accent-sky-400"
              />
              <span className="font-mono text-[11px] tabular-nums text-slate-400 sm:text-xs">
                {formatTime(flatBeats.totalSec)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 active:scale-[0.98] sm:min-h-[44px] sm:px-4 whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrevBeat}
                  aria-label="Adegan sebelumnya"
                  className="flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-slate-800 hover:text-white active:scale-[0.96] sm:min-h-[44px] sm:min-w-[44px]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextBeat}
                  aria-label="Adegan berikutnya"
                  className="flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-slate-800 hover:text-white active:scale-[0.96] sm:min-h-[44px] sm:min-w-[44px]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Ulang dari awal"
                  className="hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-slate-800 hover:text-white active:scale-[0.96]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const speeds = [0.75, 1, 1.25, 1.5];
                    const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
                    setSpeed(speeds[nextIdx]);
                  }}
                  aria-label="Ubah kecepatan pemutaran"
                  className="flex min-h-[42px] min-w-[40px] items-center justify-center rounded-xl bg-slate-800 px-2 font-mono text-[11px] font-semibold tabular-nums text-white active:scale-[0.96] sm:min-h-[44px] sm:min-w-[44px] sm:text-xs"
                >
                  {speed}x
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceEnabled;
                    setVoiceEnabled(next);
                    setSfxEnabled(next);
                  }}
                  aria-label="Aktifkan atau matikan audio narasi dan efek"
                  className={`flex min-h-[42px] min-w-[40px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:min-h-[44px] sm:min-w-[44px] sm:px-2.5 ${
                    voiceEnabled ? 'bg-slate-800 text-sky-300' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  <span className="hidden sm:inline">Suara</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSubtitles((s) => !s)}
                  aria-label="Tampilkan atau sembunyikan subtitel"
                  className={`flex min-h-[42px] min-w-[40px] items-center justify-center rounded-xl text-xs font-medium transition-colors sm:min-h-[44px] sm:min-w-[44px] ${
                    showSubtitles ? 'bg-slate-800 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Subtitles className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
                  className="flex min-h-[42px] min-w-[40px] items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-2 text-xs font-medium text-white transition-colors hover:bg-slate-700 active:scale-[0.96] sm:min-h-[44px] sm:min-w-[44px] sm:px-2.5"
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Layar Penuh'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Concept & Kisi-Kisi Deck */}
        <aside className="lg:col-span-4 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <div className="text-xs font-medium text-slate-500">
              Bab {activeChapterIndex + 1} dari {MOTION_CHAPTERS.length} · Format Interaktif Non-MP4
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900">{chapter.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{chapter.summary}</p>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500">
              Poin Kunci Adegan: {beat.label}
            </h4>
            <ul className="mt-2.5 space-y-2">
              {beat.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Indikator Kisi-Kisi Terkait</span>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                {chapter.kisiNumbers.length} butir
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {chapter.kisiNumbers.slice(0, 12).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onJumpToQuestion(num)}
                  title={`Buka soal ujian nomor ${num}`}
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-semibold tabular-nums text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 active:scale-[0.97]"
                >
                  #{num}
                </button>
              ))}
              {chapter.kisiNumbers.length > 12 && (
                <span className="flex items-center px-1.5 text-xs text-slate-500">
                  +{chapter.kisiNumbers.length - 12} lainnya
                </span>
              )}
            </div>
          </div>

          {chapter.topic !== 'strategi' && (
            <div className="border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => onPracticeChapter(chapter.topic)}
                className="min-h-[48px] w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                Latihan Kuis Bab Ini
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
