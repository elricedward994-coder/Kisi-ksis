import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SejarahVisualProps {
  beatId: string;
  isPlaying: boolean;
  speed: number;
}

export const SejarahVisuals: React.FC<SejarahVisualProps> = ({ beatId, isPlaying, speed }) => {
  const [thinkMode, setThinkMode] = useState<'diakronik' | 'sinkronik'>('diakronik');
  const [theoryMode, setTheoryMode] = useState<'brahmana' | 'ksatria' | 'waisya' | 'sudra' | 'arusbalik'>('waisya');
  const [sakaPreset, setSakaPreset] = useState<number>(1200);

  const loopDuration = (base: number) => base / Math.max(speed, 0.5);

  if (beatId === 'sej-beat-ilmu') {
    const pillars = [
      { title: 'Empiris', desc: 'Berdasarkan bukti nyata & pengalaman', color: '#F59E0B' },
      { title: 'Memiliki Objek', desc: 'Aktivitas manusia dalam ruang & waktu', color: '#38BDF8' },
      { title: 'Memiliki Teori', desc: 'Konsep & kerangka analisis sejarah', color: '#34D399' },
      { title: 'Memiliki Metode', desc: 'Heuristik, Kritik, Interpretasi, Historiografi', color: '#A78BFA' },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-center gap-2 px-2.5 py-1 sm:px-3">
        <div className="grid grid-cols-2 gap-2">
          {pillars.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-xl border border-slate-700 bg-slate-800/85 p-2.5 sm:p-3"
            >
              <div className="text-xs font-bold sm:text-sm" style={{ color: p.color }}>
                {idx + 1}. {p.title}
              </div>
              <div className="mt-0.5 text-[10px] leading-snug text-slate-300 sm:text-[11px]">{p.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (beatId === 'sej-beat-unsur') {
    return (
      <svg viewBox="0 0 380 250" className="h-full max-h-full w-full">
        {/* Connecting triangle */}
        <motion.path
          d="M190 52 L84 184 L296 184 Z"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          initial={{ pathLength: 0.2 }}
          animate={isPlaying ? { pathLength: [0.3, 1] } : { pathLength: 1 }}
          transition={isPlaying ? { duration: loopDuration(2.8), repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
        />

        {/* Top Node: Manusia */}
        <g transform="translate(190, 52)">
          <motion.circle
            r="34"
            fill="#1E293B"
            stroke="#F59E0B"
            strokeWidth="2.5"
            animate={isPlaying ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={isPlaying ? { duration: loopDuration(2), repeat: Infinity } : { duration: 0.2 }}
          />
          <text x="0" y="-4" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            MANUSIA
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#CBD5E1" fontSize="8.5">
            Unsur Utama
          </text>
        </g>

        {/* Bottom Left: Ruang */}
        <g transform="translate(84, 184)">
          <circle r="30" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="0" y="-2" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">
            RUANG
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
            Tempat
          </text>
        </g>

        {/* Bottom Right: Waktu */}
        <g transform="translate(296, 184)">
          <circle r="30" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="0" y="-2" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="700">
            WAKTU
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#94A3B8" fontSize="8.5">
            Kronologi
          </text>
        </g>

        {/* Roles Strip */}
        <rect x="44" y="222" width="292" height="22" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1" />
        <text x="190" y="236" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">
          Peran Manusia: Pelaku · Saksi · Penggerak Sejarah
        </text>
      </svg>
    );
  }

  if (beatId === 'sej-beat-diakronik-sinkronik') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden py-1">
        <svg viewBox="0 0 380 190" className="min-h-0 flex-1 w-full max-w-[350px]">
          {/* Coordinate Axes */}
          <line x1="48" y1="154" x2="348" y2="154" stroke="#475569" strokeWidth="2" />
          <line x1="48" y1="22" x2="48" y2="154" stroke="#475569" strokeWidth="2" />
          <text x="342" y="170" textAnchor="end" fill="#94A3B8" fontSize="10">
            WAKTU (Kronologis) →
          </text>
          <text x="56" y="30" fill="#94A3B8" fontSize="10">
            ↑ RUANG &amp; SUDUT PANDANG
          </text>

          {thinkMode === 'diakronik' ? (
            <g>
              <motion.rect
                x="62"
                y="108"
                height="28"
                rx="6"
                fill="#0284C7"
                fillOpacity="0.32"
                stroke="#38BDF8"
                strokeWidth="2.5"
                initial={{ width: 60 }}
                animate={{ width: 268 }}
                transition={{ duration: loopDuration(0.8), ease: 'easeOut' }}
              />
              <text x="196" y="126" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
                Memanjang dalam Waktu · Menyempit dalam Ruang
              </text>
              <text x="196" y="88" textAnchor="middle" fill="#BAE6FD" fontSize="10.5">
                Ciri: Berurutan (kronologis) dari 1 sudut pandang
              </text>
            </g>
          ) : (
            <g>
              <motion.rect
                x="166"
                y="40"
                width="54"
                rx="6"
                fill="#059669"
                fillOpacity="0.32"
                stroke="#34D399"
                strokeWidth="2.5"
                initial={{ height: 24 }}
                animate={{ height: 108 }}
                transition={{ duration: loopDuration(0.8), ease: 'easeOut' }}
              />
              <text x="193" y="174" textAnchor="middle" fill="#A7F3D0" fontSize="10.5" fontWeight="700">
                Meluas dalam Ruang · Berbagai Sudut Pandang
              </text>
              <text x="276" y="64" textAnchor="middle" fill="#D1FAE5" fontSize="9.5">
                Ekonomi · Politik · Sosial
              </text>
            </g>
          )}
        </svg>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setThinkMode('diakronik')}
            className={`min-h-[34px] rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors ${
              thinkMode === 'diakronik'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Berpikir Diakronis
          </button>
          <button
            type="button"
            onClick={() => setThinkMode('sinkronik')}
            className={`min-h-[34px] rounded-lg px-3 py-1 text-[11px] font-semibold transition-colors ${
              thinkMode === 'sinkronik'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Berpikir Sinkronis
          </button>
        </div>
      </div>
    );
  }

  if (beatId === 'sej-beat-heuristik-kritik') {
    return (
      <svg viewBox="0 0 380 250" className="h-full max-h-full w-full">
        {/* Connecting flow */}
        <line x1="90" y1="90" x2="185" y2="90" stroke="#34D399" strokeWidth="2.5" strokeDasharray="5 4" />
        <line x1="255" y1="90" x2="310" y2="175" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 4" />

        <motion.circle
          r="5"
          fill="#FBBF24"
          animate={isPlaying ? { cx: [56, 190, 290], cy: [90, 90, 175] } : { cx: 190, cy: 90 }}
          transition={isPlaying ? { duration: loopDuration(2.8), repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
        />

        {/* Step 1: Heuristik */}
        <rect x="20" y="54" width="104" height="72" rx="10" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
        <text x="72" y="82" textAnchor="middle" fill="#A7F3D0" fontSize="11.5" fontWeight="700">
          1. HEURISTIK
        </text>
        <text x="72" y="102" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          Mengumpulkan
        </text>
        <text x="72" y="114" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          Sumber Sejarah
        </text>

        {/* Step 2: Kritik Eksternal & Internal */}
        <rect x="148" y="32" width="210" height="98" rx="10" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
        <text x="253" y="56" textAnchor="middle" fill="#BAE6FD" fontSize="11.5" fontWeight="700">
          2. VERIFIKASI / KRITIK
        </text>
        <text x="253" y="78" textAnchor="middle" fill="#FDE68A" fontSize="10">
          • Kritik Eksternal: Keaslian fisik luar
        </text>
        <text x="253" y="98" textAnchor="middle" fill="#A7F3D0" fontSize="10">
          • Kritik Internal: Kebenaran isi inti
        </text>
        <text x="253" y="116" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          + Bandingkan dengan sumber lain
        </text>

        {/* Step 3: Output Fakta */}
        <rect x="86" y="164" width="228" height="58" rx="10" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
        <text x="200" y="189" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="700">
          Fakta Sejarah Teruji Keabsahannya
        </text>
        <text x="200" y="207" textAnchor="middle" fill="#94A3B8" fontSize="9.5">
          Siap masuk tahap Interpretasi &amp; Historiografi
        </text>
      </svg>
    );
  }

  if (beatId === 'sej-beat-historiografi') {
    return (
      <svg viewBox="0 0 380 240" className="h-full max-h-full w-full">
        <rect x="52" y="34" width="276" height="172" rx="12" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
        <text x="190" y="64" textAnchor="middle" fill="#34D399" fontSize="13" fontWeight="700">
          4. HISTORIOGRAFI
        </text>
        <text x="190" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="11">
          Menyajikan &amp; Menuliskan Hasil Penelitian Sejarah
        </text>
        {[0, 1, 2, 3].map((row) => (
          <motion.line
            key={row}
            x1="84"
            y1={112 + row * 20}
            x2="296"
            y2={112 + row * 20}
            stroke={row === 0 ? '#38BDF8' : '#64748B'}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            animate={isPlaying ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
            transition={{ duration: loopDuration(1.4), delay: row * 0.2, repeat: isPlaying ? Infinity : 0 }}
          />
        ))}
      </svg>
    );
  }

  if (beatId === 'sej-beat-hubungan-awal') {
    const theoryInfo = {
      brahmana: { title: 'Teori Brahmana', actor: 'Kaum Pendeta / Brahmana', detail: 'Menguasai kitab Weda & bahasa Sanskerta, diundang penguasa lokal.' },
      ksatria: { title: 'Teori Ksatria', actor: 'Prajurit & Bangsawan', detail: 'Ekspansi / pelarian politik prajurit India (Majumdar, Berg, Moens).' },
      waisya: { title: 'Teori Waisya', actor: 'Kaum Pedagang · N.J. Krom', detail: 'Dicetuskan Nicolaas Johannes Krom; perdagangan laut & perkawinan.' },
      sudra: { title: 'Teori Sudra', actor: 'Kaum Rakyat Kecil (Bawah)', detail: 'Kelompok pekerja/rakyat bawah bermigrasi mencari penghidupan baru.' },
      arusbalik: { title: 'Teori Arus Balik', actor: 'Pelajar Nusantara Aktif', detail: 'Bangsa Indonesia belajar ke India lalu kembali menyebarkan ajaran (F.D.K. Bosch).' },
    };
    const active = theoryInfo[theoryMode];

    return (
      <div className="flex h-full w-full flex-col justify-between gap-2 overflow-hidden px-2 py-1">
        <svg viewBox="0 0 380 120" className="min-h-0 flex-1 w-full">
          <circle cx="64" cy="64" r="24" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <text x="64" y="68" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
            INDIA
          </text>

          <circle cx="316" cy="64" r="28" fill="#1E293B" stroke="#34D399" strokeWidth="2" />
          <text x="316" y="68" textAnchor="middle" fill="#A7F3D0" fontSize="10.5" fontWeight="700">
            NUSANTARA
          </text>

          <path d="M92 56 Q190 12 286 56" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M286 74 Q190 110 92 74" fill="none" stroke="#F97316" strokeWidth="2" strokeDasharray="5 4" />

          <motion.circle
            r="5"
            fill="#38BDF8"
            animate={isPlaying ? { cx: [92, 190, 286], cy: [56, 34, 56] } : { cx: 190, cy: 34 }}
            transition={isPlaying ? { duration: loopDuration(2.2), repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
          />
          <text x="190" y="20" textAnchor="middle" fill="#BAE6FD" fontSize="9.5">
            Jalur Perdagangan Maritim &amp; Angin Muson
          </text>
        </svg>

        <div className="rounded-xl border border-slate-700 bg-slate-800/85 px-3 py-2 text-center">
          <div className="text-xs font-bold text-orange-300">
            {active.title} — {active.actor}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-200">{active.detail}</div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-1">
          {(
            [
              { id: 'brahmana', label: 'Brahmana' },
              { id: 'ksatria', label: 'Ksatria' },
              { id: 'waisya', label: 'Waisya' },
              { id: 'sudra', label: 'Sudra' },
              { id: 'arusbalik', label: 'Arus Balik' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheoryMode(t.id)}
              className={`min-h-[32px] rounded-lg px-2 py-1 text-[10.5px] font-semibold transition-colors ${
                theoryMode === t.id
                  ? 'bg-orange-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (beatId === 'sej-beat-kutai-sriwijaya') {
    return (
      <svg viewBox="0 0 380 250" className="h-full max-h-full w-full">
        {/* Stylized Nusantara archipelago islands */}
        <path d="M26 70 L94 134 L72 152 L14 88 Z" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.8" />
        <path d="M126 168 L244 176 L242 194 L124 186 Z" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
        <path d="M178 46 L244 50 L250 118 L184 114 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />

        {/* Kutai Pin */}
        <circle cx="232" cy="84" r="7" fill="#F59E0B" />
        <text x="260" y="72" fill="#FDE68A" fontSize="10.5" fontWeight="700">
          KUTAI
        </text>
        <text x="260" y="86" fill="#CBD5E1" fontSize="9">
          Kerajaan Hindu Pertama
        </text>

        {/* Sriwijaya Pin + Maritime Ship */}
        <motion.circle
          cx="76"
          cy="118"
          r="9"
          fill="#38BDF8"
          animate={isPlaying ? { scale: [1, 1.25, 1] } : { scale: 1 }}
          transition={isPlaying ? { duration: loopDuration(1.8), repeat: Infinity } : { duration: 0.2 }}
        />
        <text x="100" y="108" fill="#BAE6FD" fontSize="10.5" fontWeight="700">
          SRIWIJAYA
        </text>
        <text x="100" y="122" fill="#CBD5E1" fontSize="9">
          Buddha Terbesar · Kerajaan Maritim
        </text>

        {/* Tarumanegara Pin */}
        <circle cx="144" cy="174" r="7" fill="#34D399" />
        <text x="144" y="212" textAnchor="middle" fill="#A7F3D0" fontSize="10.5" fontWeight="700">
          TARUMANEGARA (Ciaruteun)
        </text>
        <text x="144" y="227" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          Raja Purnawarman · Telapak Kaki Dewa Wisnu
        </text>
      </svg>
    );
  }

  if (beatId === 'sej-beat-mataram-akulturasi') {
    return (
      <svg viewBox="0 0 380 250" className="h-full max-h-full w-full">
        {/* Animated Stepped Punden Berundak + Stupa (Borobudur Akulturasi) */}
        {[
          { y: 152, w: 220, delay: 0.05 },
          { y: 126, w: 170, delay: 0.15 },
          { y: 100, w: 120, delay: 0.25 },
          { y: 74, w: 72, delay: 0.35 },
        ].map((tier, i) => (
          <motion.rect
            key={i}
            x={190 - tier.w / 2}
            y={tier.y}
            width={tier.w}
            height="22"
            rx="4"
            fill="#1E293B"
            stroke="#38BDF8"
            strokeWidth="2"
            initial={{ opacity: 0, y: tier.y + 8 }}
            animate={{ opacity: 1, y: tier.y }}
            transition={{ duration: 0.45, delay: tier.delay }}
          />
        ))}
        {/* Main Stupa top */}
        <path d="M174 74 C174 44, 206 44, 206 74 Z" fill="#F59E0B" />
        <line x1="190" y1="36" x2="190" y2="48" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />

        <text x="190" y="198" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="700">
          Candi Borobudur: Punden Berundak + Ajaran &amp; Seni Buddha
        </text>
        <text x="190" y="218" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
          Mataram Kuno: Borobudur &amp; Prambanan · Arjunawiwaha: Mpu Kanwa
        </text>
        <text x="190" y="234" textAnchor="middle" fill="#FCA5A5" fontSize="9.5">
          Peristiwa Pralaya = Kehancuran / Malapetaka · Pengaruh Sosial: Sistem Kasta
        </text>
      </svg>
    );
  }

  if (beatId === 'sej-beat-dinasti-rajasa') {
    const events = [
      { title: 'Airlangga (1041 M)', detail: 'Membagi Panjalu & Janggala agar anak tidak saling iri dengki', color: '#38BDF8' },
      { title: 'Ken Arok (Singasari)', detail: 'Bergelar Sri Ranggah Rajasa Sang Amurwabhumi', color: '#F59E0B' },
      { title: 'Ekspedisi Pamalayu', detail: 'Memperkuat hubungan politik Singasari di Sumatra', color: '#34D399' },
      { title: 'Sumpah Palapa', detail: 'Tekad Gajah Mada menyatukan Nusantara di bawah Majapahit', color: '#C084FC' },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-center gap-1.5 px-2.5 py-1">
        {events.map((ev, idx) => (
          <motion.div
            key={ev.title}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="rounded-lg border border-slate-700 bg-slate-800/85 px-3 py-1.5 sm:py-2"
          >
            <div className="text-[11px] font-bold sm:text-xs" style={{ color: ev.color }}>
              {ev.title}
            </div>
            <div className="text-[10px] leading-snug text-slate-200 sm:text-[11px]">{ev.detail}</div>
          </motion.div>
        ))}
      </div>
    );
  }

  // sej-beat-sengkala
  const masehi = sakaPreset + 78;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-3 py-2">
      <div className="w-full max-w-sm rounded-2xl border border-violet-500/40 bg-slate-800/90 p-4 text-center">
        <div className="text-[11px] font-semibold text-violet-300">Konversi Candra Sengkala ke Tahun Masehi</div>
        <div className="mt-2 flex items-center justify-center gap-2 font-mono text-lg font-bold tabular-nums text-white sm:text-2xl">
          <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-sky-300">{sakaPreset} Saka</span>
          <span>+</span>
          <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-amber-300">78</span>
          <span>=</span>
          <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-emerald-300">{masehi} M</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {[1200, 1275, 1350, 1400].map((yr) => (
          <button
            key={yr}
            type="button"
            onClick={() => setSakaPreset(yr)}
            className={`min-h-[36px] rounded-lg px-3 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
              sakaPreset === yr
                ? 'bg-violet-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {yr} Saka
          </button>
        ))}
      </div>
    </div>
  );
};
