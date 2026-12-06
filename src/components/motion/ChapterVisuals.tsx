import React, { useState } from 'react';
import { motion } from 'motion/react';

interface ChapterVisualProps {
  beatId: string;
  isPlaying: boolean;
  speed: number;
}

export const ChapterVisuals: React.FC<ChapterVisualProps> = ({ beatId, isPlaying, speed }) => {
  const [imtPreset, setImtPreset] = useState<'kurus' | 'normal' | 'obesitas'>('kurus');
  const [basketMode, setBasketMode] = useState<'chest' | 'bounce' | 'shoot'>('chest');
  const [startMode, setStartMode] = useState<'bersedia' | 'siap' | 'ya'>('siap');

  const loopDuration = (base: number) => base / Math.max(speed, 0.5);

  if (beatId === 'beat-1-cardio') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
        <svg viewBox="0 0 380 280" className="h-full max-h-full w-full">
          <g transform="translate(190, 136)">
            <motion.circle
              cx="0"
              cy="0"
              r="96"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2"
              strokeDasharray="10 8"
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isPlaying
                  ? { duration: loopDuration(18), repeat: Infinity, ease: 'linear' }
                  : { duration: 0.3 }
              }
            />

            {[0, 90, 180, 270].map((deg) => (
              <motion.g
                key={deg}
                initial={{ rotate: deg }}
                animate={isPlaying ? { rotate: [deg, deg + 360] } : { rotate: deg }}
                transition={
                  isPlaying
                    ? { duration: loopDuration(6), repeat: Infinity, ease: 'linear' }
                    : { duration: 0.2 }
                }
              >
                <circle cx="0" cy="-96" r="4.5" fill="#34D399" />
              </motion.g>
            ))}
          </g>

          <g transform="translate(152, 144)">
            <motion.path
              d="M24 -48 C-4 -48, -32 -22, -32 14 C-32 40, -6 52, 22 44 Z"
              fill="#0284C7"
              fillOpacity="0.22"
              stroke="#38BDF8"
              strokeWidth="2.5"
              animate={isPlaying ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={
                isPlaying
                  ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.25 }
              }
            />
          </g>
          <g transform="translate(228, 144)">
            <motion.path
              d="M-24 -48 C4 -48, 32 -22, 32 14 C32 40, 6 52, -22 44 Z"
              fill="#0284C7"
              fillOpacity="0.22"
              stroke="#38BDF8"
              strokeWidth="2.5"
              animate={isPlaying ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={
                isPlaying
                  ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.25 }
              }
            />
          </g>

          <g transform="translate(190, 134)">
            <motion.path
              d="M0 28 C0 28, -26 9, -26 -8 C-26 -19, -18 -26, -9 -26 C-3 -26, 0 -21, 0 -21 C0 -21, 3 -26, 9 -26 C18 -26, 26 -19, 26 -8 C26 9, 0 28, 0 28 Z"
              fill="#EF4444"
              stroke="#FCA5A5"
              strokeWidth="2"
              animate={isPlaying ? { scale: [1, 1.18, 1, 1.12, 1] } : { scale: 1 }}
              transition={
                isPlaying
                  ? { duration: loopDuration(1.3), repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.25 }
              }
            />
          </g>

          <path
            d="M70 250 L130 250 L145 250 L155 228 L167 264 L180 218 L192 256 L205 250 L310 250"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <motion.path
            d="M70 250 L130 250 L145 250 L155 228 L167 264 L180 218 L192 256 L205 250 L310 250"
            fill="none"
            stroke="#34D399"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.35 }}
            animate={isPlaying ? { pathLength: [0, 1] } : { pathLength: 1 }}
            transition={
              isPlaying
                ? { duration: loopDuration(1.8), repeat: Infinity, ease: 'easeOut' }
                : { duration: 0.3 }
            }
          />
          <text x="190" y="274" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            SUPLAI O₂ · JANTUNG &amp; PARU-PARU
          </text>
        </svg>
      </div>
    );
  }

  if (beatId === 'beat-2-speed-load') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
        <svg viewBox="0 0 380 280" className="h-full max-h-full w-full">
          <path
            d="M66 148 A 80 80 0 0 1 226 148"
            fill="none"
            stroke="#1E293B"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <motion.path
            d="M66 148 A 80 80 0 0 1 226 148"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="16"
            strokeLinecap="round"
            initial={{ pathLength: 0.3 }}
            animate={isPlaying ? { pathLength: [0.22, 0.92, 0.72] } : { pathLength: 0.85 }}
            transition={
              isPlaying
                ? { duration: loopDuration(2.8), repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
                : { duration: 0.3 }
            }
          />
          <g transform="translate(146, 148)">
            <motion.g
              animate={isPlaying ? { rotate: [-62, 68, 35] } : { rotate: 48 }}
              transition={
                isPlaying
                  ? { duration: loopDuration(2.8), repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
                  : { duration: 0.3 }
              }
            >
              <line x1="0" y1="0" x2="0" y2="-66" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
            </motion.g>
            <circle cx="0" cy="0" r="8" fill="#F8FAFC" />
          </g>
          <text x="146" y="176" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            SPRINT 30–60 M
          </text>

          <motion.g
            animate={isPlaying ? { y: [0, -14, 0] } : { y: 0 }}
            transition={
              isPlaying
                ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.25 }
            }
          >
            <line x1="256" y1="108" x2="352" y2="108" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
            <rect x="264" y="88" width="12" height="40" rx="3" fill="#0284C7" />
            <rect x="332" y="88" width="12" height="40" rx="3" fill="#0284C7" />
            <text x="304" y="152" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              BEBAN OTOT
            </text>
          </motion.g>

          <path
            d="M40 245 L105 210 L165 232 L235 194 L300 222 L348 205 L348 258 L40 258 Z"
            fill="#059669"
            fillOpacity="0.22"
            stroke="#34D399"
            strokeWidth="2.5"
          />
          <motion.circle
            r="6"
            fill="#FBBF24"
            animate={
              isPlaying
                ? {
                    cx: [48, 105, 165, 235, 300, 344],
                    cy: [240, 206, 228, 190, 218, 201],
                  }
                : { cx: 235, cy: 190 }
            }
            transition={
              isPlaying
                ? { duration: loopDuration(3.6), repeat: Infinity, ease: 'linear' }
                : { duration: 0.25 }
            }
          />
          <text x="190" y="274" textAnchor="middle" fill="#A7F3D0" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
            CROSS COUNTRY · DAYA TAHAN MEDAN ALAM
          </text>
        </svg>
      </div>
    );
  }

  if (beatId === 'beat-3-tkji') {
    const items = [
      { name: 'Lari 60 m', measure: 'Kecepatan', pct: 86, color: '#38BDF8' },
      { name: 'Pull Up / Gantung', measure: 'Lengan & Bahu', pct: 74, color: '#818CF8' },
      { name: 'Sit Up 60 dtk', measure: 'Otot Perut', pct: 80, color: '#34D399' },
      { name: 'Loncat Tegak', measure: 'Power Tungkai', pct: 90, color: '#FBBF24' },
      { name: 'Lari 1200 / 1000 m', measure: 'Jantung-Paru', pct: 95, color: '#F87171' },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-center gap-1.5 px-2.5 py-1 sm:gap-2.5 sm:px-3">
        {items.map((item, idx) => (
          <div key={item.name} className="space-y-0.5 sm:space-y-1">
            <div className="flex items-center justify-between text-[11px] sm:text-xs">
              <span className="font-semibold text-white">{item.name}</span>
              <span className="font-mono text-[10px] text-slate-300 sm:text-[11px]">{item.measure}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800 sm:h-2.5">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: '0%' }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: loopDuration(0.85), delay: idx * 0.12, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (beatId === 'beat-1-formula') {
    const dataMap = {
      kurus: { label: '50 kg / 1,70 m', bmi: 17.3, status: 'Kurus (< 18,5)', angle: -62, color: '#38BDF8' },
      normal: { label: '64 kg / 1,70 m', bmi: 22.1, status: 'Normal (18,5–24,9)', angle: -6, color: '#34D399' },
      obesitas: { label: '80 kg / 1,60 m', bmi: 31.25, status: 'Obesitas (≥ 30)', angle: 66, color: '#F87171' },
    };
    const active = dataMap[imtPreset];

    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden py-1">
        <svg viewBox="0 0 360 190" className="min-h-0 flex-1 w-full max-w-[330px]">
          <path d="M50 155 A 130 130 0 0 1 118 48" fill="none" stroke="#38BDF8" strokeWidth="18" />
          <path d="M122 45 A 130 130 0 0 1 238 45" fill="none" stroke="#10B981" strokeWidth="18" />
          <path d="M242 48 A 130 130 0 0 1 285 95" fill="none" stroke="#F59E0B" strokeWidth="18" />
          <path d="M288 99 A 130 130 0 0 1 310 155" fill="none" stroke="#EF4444" strokeWidth="18" />

          <g transform="translate(180, 155)">
            <motion.g
              animate={{ rotate: active.angle }}
              transition={{ type: 'spring', stiffness: 115, damping: 14 }}
            >
              <line x1="0" y1="0" x2="0" y2="-96" stroke="#F8FAFC" strokeWidth="4.5" strokeLinecap="round" />
            </motion.g>
            <circle cx="0" cy="0" r="10" fill={active.color} stroke="#F8FAFC" strokeWidth="2.5" />
          </g>

          <text x="180" y="122" textAnchor="middle" fill="#F8FAFC" fontSize="22" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            {active.bmi.toFixed(2)}
          </text>
          <text x="180" y="182" textAnchor="middle" fill={active.color} fontSize="12" fontWeight="600">
            {active.status}
          </text>
        </svg>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-1.5">
          {(['kurus', 'normal', 'obesitas'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setImtPreset(key)}
              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                imtPreset === key
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {dataMap[key].label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (beatId === 'beat-2-limitation') {
    return (
      <svg viewBox="0 0 380 260" className="h-full max-h-full w-full">
        <motion.g initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
          <rect x="22" y="28" width="154" height="202" rx="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="99" y="56" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="700">
            Atlet Angkat Besi
          </text>
          <rect x="42" y="74" width="114" height="22" rx="4" fill="#0284C7" />
          <text x="99" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
            Massa Otot Padat 78%
          </text>
          <rect x="42" y="106" width="38" height="16" rx="4" fill="#34D399" />
          <text x="86" y="118" fill="#A7F3D0" fontSize="10">
            Lemak Rendah
          </text>
          <text x="99" y="156" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            IMT = 27,8 kg/m²
          </text>
          <text x="99" y="186" textAnchor="middle" fill="#38BDF8" fontSize="10">
            Perlu baca komposisi tubuh!
          </text>
        </motion.g>

        <motion.g initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.12 }}>
          <rect x="204" y="28" width="154" height="202" rx="12" fill="#1E293B" stroke="#F87171" strokeWidth="1.5" />
          <text x="281" y="56" textAnchor="middle" fill="#FECACA" fontSize="12" fontWeight="700">
            Obesitas Lemak Tinggi
          </text>
          <rect x="224" y="74" width="114" height="22" rx="4" fill="#DC2626" />
          <text x="281" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
            Lemak Viseral Tinggi
          </text>
          <text x="281" y="128" textAnchor="middle" fill="#FCA5A5" fontSize="10.5">
            • Diabetes Melitus Tipe 2
          </text>
          <text x="281" y="148" textAnchor="middle" fill="#FCA5A5" fontSize="10.5">
            • Hipertensi
          </text>
          <text x="281" y="168" textAnchor="middle" fill="#FCA5A5" fontSize="10.5">
            • Jantung Koroner
          </text>
          <text x="281" y="198" textAnchor="middle" fill="#F87171" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            IMT ≥ 30,0 kg/m²
          </text>
        </motion.g>
      </svg>
    );
  }

  if (beatId === 'beat-1-smoke-drugs') {
    return (
      <svg viewBox="0 0 380 260" className="h-full max-h-full w-full">
        <motion.path
          d="M190 28 L292 66 L292 142 C292 195 246 226 190 242 C134 226 88 195 88 142 L88 66 Z"
          fill="#0F172A"
          stroke="#10B981"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: loopDuration(1.0) }}
        />

        {[
          { label: 'NIKOTIN', cx: 48, cy: 88, color: '#EF4444' },
          { label: 'TAR', cx: 332, cy: 92, color: '#F59E0B' },
          { label: 'CO', cx: 52, cy: 186, color: '#F87171' },
          { label: 'NARKOTIKA', cx: 330, cy: 184, color: '#DC2626' },
        ].map((mol, i) => (
          <motion.g
            key={mol.label}
            animate={isPlaying ? { x: [0, i % 2 === 0 ? 9 : -9, 0], y: [0, -7, 0] } : { x: 0, y: 0 }}
            transition={
              isPlaying
                ? { duration: loopDuration(2.2), repeat: Infinity, delay: i * 0.25 }
                : { duration: 0.25 }
            }
          >
            <circle cx={mol.cx} cy={mol.cy} r="22" fill={mol.color} fillOpacity="0.2" stroke={mol.color} strokeWidth="2" />
            <text x={mol.cx} y={mol.cy + 4} textAnchor="middle" fill="#FCA5A5" fontSize="8.5" fontWeight="700">
              {mol.label}
            </text>
          </motion.g>
        ))}

        <text x="190" y="106" textAnchor="middle" fill="#34D399" fontSize="13" fontWeight="700">
          PERISAI REMAJA SEHAT
        </text>
        <text x="190" y="132" textAnchor="middle" fill="#E2E8F0" fontSize="11">
          1. Aktif Berolahraga
        </text>
        <text x="190" y="152" textAnchor="middle" fill="#E2E8F0" fontSize="11">
          2. Pergaulan Positif
        </text>
        <text x="190" y="172" textAnchor="middle" fill="#E2E8F0" fontSize="11">
          3. Berani Menolak Asertif
        </text>
        <text x="190" y="192" textAnchor="middle" fill="#E2E8F0" fontSize="11">
          4. Konseling Ortu / BK
        </text>
      </svg>
    );
  }

  if (beatId === 'beat-2-7habits') {
    const habits = [
      'Bangun Pagi',
      'Beribadah',
      'Berolahraga',
      'Makan Sehat',
      'Gemar Belajar',
      'Bermasyarakat',
      'Tidur Cepat',
    ];
    return (
      <svg viewBox="0 0 380 260" className="h-full max-h-full w-full">
        <g transform="translate(190, 130)">
          <motion.circle
            cx="0"
            cy="0"
            r="92"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={
              isPlaying
                ? { duration: loopDuration(24), repeat: Infinity, ease: 'linear' }
                : { duration: 0.3 }
            }
          />
          <circle cx="0" cy="0" r="46" fill="#0284C7" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2" />
          <text x="0" y="-4" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="700">
            7 Kebiasaan
          </text>
          <text x="0" y="14" textAnchor="middle" fill="#BAE6FD" fontSize="10.5">
            Anak Hebat
          </text>
        </g>

        {habits.map((habit, idx) => {
          const angle = ((idx * 360) / 7 - 90) * (Math.PI / 180);
          const x = 190 + Math.cos(angle) * 102;
          const y = 130 + Math.sin(angle) * 90;
          return (
            <motion.g
              key={habit}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
            >
              <rect x={x - 43} y={y - 13} width="86" height="26" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
              <text x={x} y={y + 4} textAnchor="middle" fill="#F1F5F9" fontSize="9.5" fontWeight="600">
                {idx + 1}. {habit}
              </text>
            </motion.g>
          );
        })}
      </svg>
    );
  }

  if (beatId === 'beat-1-history-events') {
    const groups = [
      { title: 'Jalan', example: 'Jalan Cepat', color: '#38BDF8' },
      { title: 'Lari', example: 'Sprint · Estafet 4×100 m', color: '#F59E0B' },
      { title: 'Lompat', example: 'Lompat Jauh · Tinggi', color: '#34D399' },
      { title: 'Lempar', example: 'Lembing · Tolak Peluru', color: '#F87171' },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-center gap-2 px-2.5 py-1 sm:gap-3 sm:px-3">
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200 sm:text-xs">
          <span className="font-semibold text-amber-300">Masa Primitif:</span> Lari, lompat &amp; lempar untuk{' '}
          <span className="font-semibold text-white">bertahan hidup, berburu, &amp; hindari bahaya</span>.
        </div>
        <div className="grid grid-cols-2 gap-2">
          {groups.map((g, idx) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.09 }}
              className="rounded-lg border border-slate-700 bg-slate-800/80 p-2.5 sm:p-3"
            >
              <div className="text-xs font-bold sm:text-sm" style={{ color: g.color }}>
                {g.title}
              </div>
              <div className="mt-0.5 text-[10px] text-slate-300 sm:text-[11px]">{g.example}</div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (beatId === 'beat-2-start-relay') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden py-1">
        <svg viewBox="0 0 380 185" className="min-h-0 flex-1 w-full max-w-[350px]">
          <line x1="20" y1="126" x2="360" y2="126" stroke="#475569" strokeWidth="3" />
          <line x1="245" y1="118" x2="245" y2="134" stroke="#F8FAFC" strokeWidth="2.5" />

          {startMode === 'bersedia' && (
            <g>
              <circle cx="212" cy="74" r="10" fill="#FBBF24" />
              <path d="M204 82 L148 94" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
              <path d="M204 82 L222 124" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M148 94 L186 102 L166 124" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M148 94 L164 124 L112 124" stroke="#F59E0B" strokeWidth="6" fill="none" strokeLinecap="round" />
              <text x="190" y="148" textAnchor="middle" fill="#FDE68A" fontSize="10.5">
                Bersedia: Lutut belakang di tanah (Medium: sejajar kaki depan)
              </text>
            </g>
          )}
          {startMode === 'siap' && (
            <g>
              <circle cx="222" cy="70" r="10" fill="#FBBF24" />
              <path d="M214 78 L142 62" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
              <path d="M214 78 L228 124" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M142 62 L182 94 L164 124" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M142 62 L140 98 L112 124" stroke="#F59E0B" strokeWidth="6" fill="none" strokeLinecap="round" />
              <text x="190" y="148" textAnchor="middle" fill="#BAE6FD" fontSize="10.5">
                Siap: Panggul lebih tinggi dari bahu, berat condong ke depan
              </text>
            </g>
          )}
          {startMode === 'ya' && (
            <g>
              <motion.g
                animate={isPlaying ? { x: [0, 88, 0] } : { x: 40 }}
                transition={
                  isPlaying
                    ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeOut' }
                    : { duration: 0.25 }
                }
              >
                <circle cx="195" cy="54" r="10" fill="#34D399" />
                <path d="M190 64 L162 94" stroke="#34D399" strokeWidth="7" strokeLinecap="round" />
                <path d="M162 94 L204 106 L192 124" stroke="#38BDF8" strokeWidth="6" fill="none" strokeLinecap="round" />
                <path d="M162 94 L126 112 L106 124" stroke="#F59E0B" strokeWidth="6" fill="none" strokeLinecap="round" />
              </motion.g>
              <text x="190" y="148" textAnchor="middle" fill="#A7F3D0" fontSize="10.5">
                Ya!: Tolakan eksplosif! Estafet 400 m = 4 × 100 m
              </text>
            </g>
          )}

          <rect x="40" y="164" width="300" height="8" rx="4" fill="#1E293B" />
          {[0, 1, 2, 3].map((leg) => (
            <rect
              key={leg}
              x={42 + leg * 75}
              y="165"
              width="71"
              height="6"
              rx="3"
              fill={leg % 2 === 0 ? '#F59E0B' : '#38BDF8'}
            />
          ))}
        </svg>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-1.5">
          {(['bersedia', 'siap', 'ya'] as const).map((phase) => (
            <button
              key={phase}
              type="button"
              onClick={() => setStartMode(phase)}
              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                startMode === phase
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (beatId === 'beat-1-invasion-rules') {
    return (
      <svg viewBox="0 0 380 260" className="h-full max-h-full w-full">
        <rect x="20" y="34" width="160" height="180" rx="10" fill="#1E293B" stroke="#EA580C" strokeWidth="2" />
        <text x="100" y="56" textAnchor="middle" fill="#FDBA74" fontSize="11.5" fontWeight="700">
          PERMAINAN INVASI
        </text>
        <text x="100" y="74" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          Masuki area lawan → Cetak skor
        </text>
        <circle cx="155" cy="126" r="11" fill="none" stroke="#EA580C" strokeWidth="2.5" />
        <motion.circle
          r="6"
          fill="#FB923C"
          animate={isPlaying ? { cx: [45, 95, 130, 155], cy: [148, 114, 136, 126] } : { cx: 120, cy: 126 }}
          transition={
            isPlaying
              ? { duration: loopDuration(2.4), repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.25 }
          }
        />
        <text x="100" y="198" textAnchor="middle" fill="#FED7AA" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Basket · 5 Pemain/Tim
        </text>

        <rect x="200" y="34" width="160" height="180" rx="10" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
        <text x="280" y="56" textAnchor="middle" fill="#BAE6FD" fontSize="11.5" fontWeight="700">
          PERMAINAN NET
        </text>
        <text x="280" y="74" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          Dipisahkan Net · Tanpa kontak
        </text>
        <line x1="280" y1="88" x2="280" y2="178" stroke="#F8FAFC" strokeWidth="3" strokeDasharray="4 3" />
        <motion.circle
          r="6"
          fill="#FACC15"
          animate={
            isPlaying
              ? { cx: [228, 280, 334, 280, 228], cy: [146, 98, 152, 102, 146] }
              : { cx: 280, cy: 100 }
          }
          transition={
            isPlaying
              ? { duration: loopDuration(2.8), repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.25 }
          }
        />
        <text x="280" y="198" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Voli · Seberangkan Bola
        </text>
      </svg>
    );
  }

  if (beatId === 'beat-2-techniques') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden py-1">
        <svg viewBox="0 0 380 185" className="min-h-0 flex-1 w-full max-w-[350px]">
          <line x1="24" y1="158" x2="356" y2="158" stroke="#475569" strokeWidth="2" />
          <circle cx="76" cy="64" r="12" fill="#E2E8F0" />
          <path d="M76 78 L76 122 L62 156 M76 122 L90 156" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" fill="none" />

          {basketMode === 'chest' && (
            <g>
              <circle cx="304" cy="64" r="12" fill="#94A3B8" />
              <path d="M304 78 L304 122 L290 156 M304 122 L318 156" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" fill="none" />
              <motion.circle
                r="10"
                fill="#EA580C"
                stroke="#FED7AA"
                strokeWidth="2"
                animate={isPlaying ? { cx: [104, 278, 104], cy: [90, 90, 90] } : { cx: 190, cy: 90 }}
                transition={
                  isPlaying
                    ? { duration: loopDuration(1.8), repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.25 }
                }
              />
              <text x="190" y="176" textAnchor="middle" fill="#FDBA74" fontSize="11">
                Chest Pass: Lurus setinggi dada rekan
              </text>
            </g>
          )}

          {basketMode === 'bounce' && (
            <g>
              <circle cx="304" cy="64" r="12" fill="#94A3B8" />
              <path d="M304 78 L304 122 L290 156 M304 122 L318 156" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" fill="none" />
              <rect x="182" y="68" width="16" height="88" rx="4" fill="#EF4444" fillOpacity="0.4" />
              <motion.circle
                r="10"
                fill="#EA580C"
                stroke="#FED7AA"
                strokeWidth="2"
                animate={isPlaying ? { cx: [102, 200, 278], cy: [90, 148, 92] } : { cx: 200, cy: 148 }}
                transition={
                  isPlaying
                    ? { duration: loopDuration(1.6), repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.25 }
                }
              />
              <text x="190" y="176" textAnchor="middle" fill="#FDBA74" fontSize="11">
                Bounce Pass: Memantul lantai lewati penjaga
              </text>
            </g>
          )}

          {basketMode === 'shoot' && (
            <g>
              <line x1="332" y1="36" x2="332" y2="156" stroke="#64748B" strokeWidth="4" />
              <rect x="328" y="34" width="6" height="36" fill="#F8FAFC" />
              <ellipse cx="312" cy="64" rx="14" ry="4" fill="none" stroke="#F97316" strokeWidth="3" />
              <motion.circle
                r="9"
                fill="#EA580C"
                stroke="#FED7AA"
                strokeWidth="2"
                animate={
                  isPlaying
                    ? { cx: [96, 175, 250, 312, 312], cy: [78, 32, 28, 62, 145] }
                    : { cx: 210, cy: 36 }
                }
                transition={
                  isPlaying
                    ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.25 }
                }
              />
              <text x="190" y="176" textAnchor="middle" fill="#A7F3D0" fontSize="11">
                Shooting BEEF (Balance, Eyes, Elbow, Follow-through)
              </text>
            </g>
          )}
        </svg>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-1.5">
          {(
            [
              { id: 'chest', label: 'Chest Pass' },
              { id: 'bounce', label: 'Bounce Pass' },
              { id: 'shoot', label: 'Shooting BEEF' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setBasketMode(mode.id)}
              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                basketMode === mode.id
                  ? 'bg-orange-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (beatId === 'beat-1-history-fivb') {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-2 px-2.5 py-1 sm:gap-3 sm:px-3">
        <div className="rounded-xl border border-blue-500/30 bg-slate-800/85 p-3 sm:p-4">
          <div className="font-mono text-[10px] text-sky-400 sm:text-xs">1895 · YMCA HOLYOKE, MASSACHUSETTS</div>
          <div className="mt-0.5 font-display text-base font-bold text-white sm:text-xl">William G. Morgan — Mintonette</div>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-300 sm:text-xs">
            Nama awal bola voli adalah Mintonette sebelum dikenal sebagai Volleyball.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0.85, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-3 sm:p-3.5"
        >
          <div className="text-[11px] font-bold text-emerald-300 sm:text-xs">Aturan Resmi FIVB: Sentuhan Block</div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-200 sm:text-xs">
            <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-amber-300">Block (0)</span>
            <span>→</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 font-mono">1</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 font-mono">2</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 font-mono">3 Sentuhan</span>
          </div>
          <p className="mt-1 text-[10px] text-emerald-200 sm:text-[11px]">
            Sentuhan block TIDAK dihitung sebagai jatah 3 sentuhan tim!
          </p>
        </motion.div>
      </div>
    );
  }

  if (beatId === 'beat-2-skills-teamwork') {
    return (
      <svg viewBox="0 0 380 250" className="h-full max-h-full w-full">
        <line x1="20" y1="205" x2="360" y2="205" stroke="#475569" strokeWidth="2.5" />
        <line x1="210" y1="104" x2="210" y2="205" stroke="#F8FAFC" strokeWidth="4" />
        <text x="210" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="10">
          NET
        </text>

        <circle cx="66" cy="126" r="10" fill="#E2E8F0" />
        <path d="M66 138 L66 175 L54 204 M66 175 L78 204" stroke="#E2E8F0" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        <g transform="translate(66, 146)">
          <motion.g
            animate={isPlaying ? { rotate: [35, -32, 35] } : { rotate: -10 }}
            transition={
              isPlaying
                ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.25 }
            }
          >
            <line x1="0" y1="0" x2="32" y2="0" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          </motion.g>
        </g>

        <path d="M98 148 Q195 30 326 144" fill="none" stroke="#34D399" strokeWidth="2" strokeDasharray="5 5" />
        <motion.circle
          r="9"
          fill="#FACC15"
          stroke="#FEF08A"
          strokeWidth="2"
          animate={
            isPlaying
              ? { cx: [98, 195, 275, 326], cy: [148, 72, 92, 144] }
              : { cx: 195, cy: 72 }
          }
          transition={
            isPlaying
              ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.25 }
          }
        />

        <circle cx="326" cy="134" r="10" fill="#38BDF8" />
        <path d="M326 144 L318 175 L306 204 M318 175 L336 204" stroke="#38BDF8" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        <path d="M320 150 L294 162" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />

        <text x="190" y="230" textAnchor="middle" fill="#A7F3D0" fontSize="10.5">
          Servis parabola lewati net · Passing bawah: lengan lurus &amp; lutut mengeper
        </text>
      </svg>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-center gap-2 px-2.5 py-1 sm:gap-3 sm:px-3">
      {[
        { range: 'No. 1–20', label: 'Pilihan Ganda', count: '20 Soal', color: '#38BDF8' },
        { range: 'No. 21–30', label: 'Benar / Salah', count: '10 Soal', color: '#34D399' },
        { range: 'No. 31–40', label: 'Pilihan Ganda Kompleks', count: '10 Soal', color: '#FBBF24' },
      ].map((row, idx) => (
        <motion.div
          key={row.range}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.12 }}
          className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 sm:px-4 sm:py-3"
        >
          <div>
            <div className="font-mono text-[11px] sm:text-xs" style={{ color: row.color }}>
              {row.range}
            </div>
            <div className="text-xs font-bold text-white sm:text-sm">{row.label}</div>
          </div>
          <div className="font-mono text-xs font-semibold tabular-nums text-slate-200 sm:text-sm">{row.count}</div>
        </motion.div>
      ))}
    </div>
  );
};
