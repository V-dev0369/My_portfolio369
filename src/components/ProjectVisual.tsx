import type { ProjectItem } from '../config/portfolio';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
  compact?: boolean;
}

/**
 * Original architectural schematic visuals for each project.
 * Designed to represent system structure without fabricating screenshots.
 */
export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? 'h-44' : 'h-48 sm:h-52';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/10 bg-[#080D1B] select-none`}
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div className="bg-subtle-grid absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent" />

      {type === 'findit' && (
        <svg viewBox="0 0 400 200" className="relative h-full w-full p-4">
          <defs>
            <linearGradient id="finditGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {/* Search bar node */}
          <rect x="44" y="24" width="312" height="32" rx="8" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
          <circle cx="64" cy="40" r="6" stroke="#6366F1" strokeWidth="2" fill="none" />
          <line x1="68.5" y1="44.5" x2="73" y2="49" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
          <rect x="84" y="36" width="132" height="8" rx="4" fill="rgba(248,250,252,0.2)" />
          <rect x="292" y="33" width="52" height="14" rx="7" fill="rgba(99,102,241,0.22)" stroke="#6366F1" strokeOpacity="0.5" />
          {/* Connectors */}
          <path d="M200 56 V82 M200 82 H96 V98 M200 82 V98 M200 82 H304 V98" stroke="url(#finditGrad)" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
          {/* File clusters */}
          {[
            { x: 44, label: 'DOCS' },
            { x: 148, label: 'INDEX' },
            { x: 252, label: 'SEMANTIC' },
          ].map((node, idx) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y="98"
                width="104"
                height="68"
                rx="10"
                fill="#0D1425"
                stroke={idx === 1 ? 'rgba(99,102,241,0.55)' : 'rgba(255,255,255,0.1)'}
              />
              <rect x={node.x + 14} y="114" width="42" height="6" rx="3" fill={idx === 1 ? '#6366F1' : 'rgba(148,163,184,0.45)'} />
              <rect x={node.x + 14} y="128" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
              <rect x={node.x + 14} y="140" width="58" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
            </g>
          ))}
        </svg>
      )}

      {type === 'aris' && (
        <svg viewBox="0 0 400 200" className="relative h-full w-full p-4">
          {/* Concentric assistant rings */}
          <circle cx="200" cy="100" r="68" stroke="rgba(168,85,247,0.22)" strokeWidth="1" strokeDasharray="4 4" fill="none" />
          <circle cx="200" cy="100" r="46" stroke="rgba(99,102,241,0.35)" strokeWidth="1.5" fill="rgba(13,20,37,0.85)" />
          <circle cx="200" cy="100" r="18" fill="rgba(99,102,241,0.25)" stroke="#A855F7" strokeWidth="1.5" />
          <circle cx="200" cy="100" r="5" fill="#F8FAFC" />
          {/* Orbiting capability nodes */}
          {[
            { x: 92, y: 54 },
            { x: 308, y: 54 },
            { x: 82, y: 146 },
            { x: 318, y: 146 },
          ].map((pt, idx) => (
            <g key={idx}>
              <line x1="200" y1="100" x2={pt.x} y2={pt.y} stroke="rgba(168,85,247,0.35)" strokeWidth="1.2" />
              <rect x={pt.x - 28} y={pt.y - 14} width="56" height="28" rx="8" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
              <circle cx={pt.x - 14} cy={pt.y} r="3.5" fill={idx % 2 === 0 ? '#6366F1' : '#A855F7'} />
              <rect x={pt.x - 5} y={pt.y - 2.5} width="22" height="5" rx="2.5" fill="rgba(248,250,252,0.25)" />
            </g>
          ))}
        </svg>
      )}

      {type === 'spendguard' && (
        <svg viewBox="0 0 400 200" className="relative h-full w-full p-4">
          {/* Mobile frame */}
          <rect x="136" y="18" width="128" height="164" rx="18" fill="#0D1425" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <rect x="178" y="26" width="44" height="4" rx="2" fill="rgba(255,255,255,0.15)" />
          {/* Balance card */}
          <rect x="150" y="42" width="100" height="42" rx="10" fill="rgba(99,102,241,0.16)" stroke="rgba(99,102,241,0.45)" />
          <rect x="160" y="52" width="38" height="5" rx="2.5" fill="rgba(248,250,252,0.3)" />
          <rect x="160" y="64" width="64" height="8" rx="4" fill="#F8FAFC" fillOpacity="0.8" />
          {/* Analytics bars */}
          {[28, 44, 22, 52, 36, 48].map((h, i) => (
            <rect
              key={i}
              x={154 + i * 16}
              y={152 - h}
              width="10"
              height={h}
              rx="3"
              fill={i === 3 ? '#A855F7' : 'rgba(99,102,241,0.55)'}
            />
          ))}
          {/* Side insight badges */}
          <rect x="32" y="60" width="84" height="32" rx="8" fill="#0D1425" stroke="rgba(255,255,255,0.1)" />
          <rect x="44" y="72" width="60" height="6" rx="3" fill="rgba(148,163,184,0.35)" />
          <rect x="284" y="106" width="84" height="32" rx="8" fill="#0D1425" stroke="rgba(255,255,255,0.1)" />
          <rect x="296" y="118" width="60" height="6" rx="3" fill="rgba(168,85,247,0.45)" />
        </svg>
      )}

      {type === 'hospitality' && (
        <svg viewBox="0 0 400 200" className="relative h-full w-full p-4">
          {/* QR Table Node */}
          <rect x="34" y="52" width="86" height="96" rx="12" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
          <rect x="53" y="68" width="18" height="18" rx="3" stroke="#6366F1" strokeWidth="2" fill="none" />
          <rect x="83" y="68" width="18" height="18" rx="3" stroke="#6366F1" strokeWidth="2" fill="none" />
          <rect x="53" y="98" width="18" height="18" rx="3" stroke="#6366F1" strokeWidth="2" fill="none" />
          <rect x="83" y="98" width="18" height="18" rx="3" fill="rgba(168,85,247,0.55)" />
          <rect x="53" y="128" width="48" height="5" rx="2.5" fill="rgba(248,250,252,0.25)" />
          {/* WebSocket stream */}
          <path d="M120 100 H172" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="146" cy="100" r="6" fill="#080D1B" stroke="#A855F7" strokeWidth="2" />
          <path d="M228 100 H280" stroke="#A855F7" strokeWidth="2" strokeDasharray="4 4" />
          {/* FastAPI Hub */}
          <rect x="172" y="66" width="56" height="68" rx="12" fill="rgba(99,102,241,0.16)" stroke="#6366F1" strokeWidth="1.5" />
          <circle cx="200" cy="92" r="8" fill="#6366F1" fillOpacity="0.6" />
          <rect x="184" y="110" width="32" height="5" rx="2.5" fill="#F8FAFC" fillOpacity="0.7" />
          {/* Kitchen Dashboard */}
          <rect x="280" y="42" width="90" height="116" rx="12" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
          <rect x="294" y="58" width="62" height="16" rx="5" fill="rgba(16,185,129,0.2)" stroke="rgba(16,185,129,0.45)" />
          <rect x="294" y="84" width="62" height="16" rx="5" fill="rgba(255,255,255,0.06)" />
          <rect x="294" y="110" width="62" height="16" rx="5" fill="rgba(255,255,255,0.06)" />
          <rect x="294" y="136" width="38" height="6" rx="3" fill="rgba(168,85,247,0.5)" />
        </svg>
      )}

      {type === 'remoteok' && (
        <svg viewBox="0 0 400 200" className="relative h-full w-full p-4">
          {/* API Feed -> Filter -> Telegram */}
          <rect x="34" y="64" width="88" height="72" rx="12" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
          <rect x="48" y="80" width="44" height="6" rx="3" fill="#6366F1" />
          <rect x="48" y="94" width="60" height="5" rx="2.5" fill="rgba(248,250,252,0.2)" />
          <rect x="48" y="106" width="52" height="5" rx="2.5" fill="rgba(248,250,252,0.12)" />

          <path d="M122 100 H156" stroke="#6366F1" strokeWidth="1.8" />
          <rect x="156" y="70" width="88" height="60" rx="12" fill="rgba(99,102,241,0.14)" stroke="rgba(99,102,241,0.5)" />
          <rect x="172" y="88" width="56" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.8" />
          <rect x="178" y="102" width="44" height="6" rx="3" fill="#A855F7" fillOpacity="0.7" />

          <path d="M244 100 H278" stroke="#A855F7" strokeWidth="1.8" />
          <rect x="278" y="64" width="88" height="72" rx="12" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
          <path d="M306 96 L338 82 L328 114 L318 104 L306 96 Z" fill="rgba(99,102,241,0.35)" stroke="#6366F1" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}

      {type === 'novaai' && (
        <svg viewBox="0 0 400 200" className="relative h-full w-full p-4">
          {/* Flutter Client -> Python Core -> Modular Nodes */}
          <rect x="34" y="48" width="96" height="104" rx="14" fill="#0D1425" stroke="rgba(255,255,255,0.14)" />
          <rect x="48" y="64" width="68" height="12" rx="4" fill="rgba(99,102,241,0.22)" stroke="rgba(99,102,241,0.45)" />
          <rect x="48" y="86" width="56" height="6" rx="3" fill="rgba(248,250,252,0.2)" />
          <rect x="48" y="100" width="68" height="6" rx="3" fill="rgba(248,250,252,0.12)" />
          <rect x="48" y="122" width="44" height="14" rx="7" fill="rgba(168,85,247,0.35)" />

          <path d="M130 100 H168" stroke="#6366F1" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="168" y="62" width="76" height="76" rx="16" fill="rgba(99,102,241,0.14)" stroke="#A855F7" strokeWidth="1.5" />
          <circle cx="206" cy="94" r="12" fill="rgba(168,85,247,0.3)" stroke="#A855F7" strokeWidth="1.5" />
          <rect x="184" y="116" width="44" height="6" rx="3" fill="#F8FAFC" fillOpacity="0.75" />

          <path d="M244 82 L286 58 M244 100 H286 M244 118 L286 142" stroke="rgba(99,102,241,0.5)" strokeWidth="1.5" />
          {[42, 84, 126].map((y, idx) => (
            <g key={y}>
              <rect x="286" y={y} width="80" height="32" rx="8" fill="#0D1425" stroke="rgba(255,255,255,0.12)" />
              <circle cx="302" cy={y + 16} r="4" fill={idx === 1 ? '#A855F7' : '#6366F1'} />
              <rect x="314" y={y + 13} width="38" height="6" rx="3" fill="rgba(248,250,252,0.25)" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
