import React from 'react';

export const ChestPassDiagram: React.FC = () => (
  <svg
    viewBox="0 0 460 190"
    className="w-full max-w-md rounded-xl border border-slate-200 bg-slate-900 text-white"
    role="img"
    aria-label="Ilustrasi gerakan chest pass bola basket"
  >
    <defs>
      <marker id="arrowSky" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#38BDF8" />
      </marker>
    </defs>
    {/* Floor line */}
    <line x1="24" y1="164" x2="436" y2="164" stroke="#334155" strokeWidth="2" />

    {/* Passer silhouette */}
    <circle cx="96" cy="52" r="14" fill="#E2E8F0" />
    <path d="M96 68 L96 116 L76 162 M96 116 L118 162" stroke="#E2E8F0" strokeWidth="7" strokeLinecap="round" fill="none" />
    {/* Arms pushing forward at chest level */}
    <path d="M96 80 L142 84" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" fill="none" />
    <circle cx="156" cy="84" r="13" fill="#EA580C" stroke="#FED7AA" strokeWidth="2" />
    <path d="M145 84 Q156 75 167 84 M156 71 Q150 84 156 97" stroke="#7C2D12" strokeWidth="1.5" fill="none" />

    {/* Trajectory straight arrow at chest height */}
    <line
      x1="178"
      y1="84"
      x2="314"
      y2="84"
      stroke="#38BDF8"
      strokeWidth="3"
      strokeDasharray="6 5"
      markerEnd="url(#arrowSky)"
    />
    <text x="246" y="72" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
      Lurus setinggi dada
    </text>

    {/* Receiver silhouette */}
    <circle cx="364" cy="52" r="14" fill="#94A3B8" />
    <path d="M364 68 L364 116 L346 162 M364 116 L382 162" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" fill="none" />
    <path d="M364 80 L328 84" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" fill="none" />

    <text x="96" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">
      Pengoper
    </text>
    <text x="364" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">
      Penerima
    </text>
  </svg>
);

export const StartMediumDiagram: React.FC = () => (
  <svg
    viewBox="0 0 460 190"
    className="w-full max-w-md rounded-xl border border-slate-200 bg-slate-900 text-white"
    role="img"
    aria-label="Diagram posisi kaki start menengah (medium start)"
  >
    {/* Track surface */}
    <line x1="20" y1="146" x2="440" y2="146" stroke="#475569" strokeWidth="3" />
    {/* Start line */}
    <line x1="335" y1="138" x2="335" y2="156" stroke="#F8FAFC" strokeWidth="3" />
    <text x="335" y="172" textAnchor="middle" fill="#CBD5E1" fontSize="10">
      Garis Start
    </text>

    {/* Runner in crouch "Bersedia" position */}
    {/* Head & torso */}
    <circle cx="294" cy="86" r="11" fill="#E2E8F0" />
    <path d="M286 95 L220 108" stroke="#E2E8F0" strokeWidth="8" strokeLinecap="round" />
    {/* Arms vertical behind start line */}
    <path d="M282 96 L305 144" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
    {/* Front leg (knee raised, foot on front block) */}
    <path d="M220 108 L266 118 L244 144" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Rear leg (knee touching ground parallel to front toe/arch) */}
    <path d="M220 108 L238 144 L175 144" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />

    {/* Alignment indicator between rear knee (238) and front foot (244) */}
    <line x1="241" y1="126" x2="241" y2="158" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 3" />
    <text x="208" y="172" textAnchor="middle" fill="#FDE68A" fontSize="10">
      Lutut belakang sejajar ujung kaki depan
    </text>
  </svg>
);
