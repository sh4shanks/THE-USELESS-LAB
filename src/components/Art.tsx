/** Hand-drawn, glossy, 3D-ish lab objects. All original, all inline SVG. */
import { useId } from 'react';
import type { ExperimentId } from '../lib/experiments';

const INK = '#17150f';

export function Duck({ className, hat = true }: { className?: string; hat?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 190" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx="35%" cy="28%" r="80%">
          <stop offset="0" stopColor="#fff6a8" />
          <stop offset=".55" stopColor="#ffd91f" />
          <stop offset="1" stopColor="#e99a00" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="176" rx="66" ry="9" fill={INK} opacity=".16" />
      <path d="M30 112c8 2 20 4 30-4 4-4 8-8 16-10-12-9-18-22-17-36 2-26 24-42 47-40s40 22 38 46c-1 11-6 20-13 26 24 8 40 22 40 40 0 26-32 40-72 40s-76-16-76-44c0-8 3-15 7-18Z" fill={`url(#${id})`} stroke={INK} strokeWidth="5" />
      <path d="M140 62c14-4 30 0 40 8-6 12-26 16-42 10Z" fill="#ff6a1a" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="120" cy="54" r="9" fill="#fff" stroke={INK} strokeWidth="4" />
      <circle cx="123" cy="55" r="4" fill={INK} />
      <path d="M62 128c14 18 46 20 62 4-6 26-52 30-62-4Z" fill="#ffc400" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {hat && (
        <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
          <path d="M70 34c6-26 62-36 82-4-24-8-58-6-82 4Z" fill="#2342d8" />
          <path d="M64 38c24-16 70-18 94-4l-4 7c-28-10-58-9-86 4Z" fill="#17289a" />
        </g>
      )}
    </svg>
  );
}

export function Banana({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fff38a" />
          <stop offset=".5" stopColor="#ffd60a" />
          <stop offset="1" stopColor="#d99a00" />
        </linearGradient>
      </defs>
      <path d="M36 44c4 58 52 96 126 76l14 14c-28 36-92 40-130 8C14 114 8 70 24 42l-2-20 16-2Z" fill={`url(#${id})`} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M32 52c4 56 56 96 130 74" fill="none" stroke="#b77d00" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 22l16-2 1 12-14 2Z" fill="#6b4a12" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M40 70c6 22 18 36 34 46" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}

export function Orb({ className, color = '#2342d8' }: { className?: string; color?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="72%">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".22" stopColor={color} />
          <stop offset="1" stopColor={INK} />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${id})`} />
    </svg>
  );
}

export function Cube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M50 8 90 28 50 48 10 28Z" fill="#ffb27a" />
        <path d="M10 28 50 48v44L10 72Z" fill="#ff6a1a" />
        <path d="M90 28 50 48v44l40-20Z" fill="#c4430a" />
      </g>
    </svg>
  );
}

/** Small illustration per experiment, used on the collection cards. */
export function CardArt({ id, className }: { id: ExperimentId; className?: string }) {
  if (id === 'banana') return <Banana className={className} />;
  if (id === 'duck') return <Duck className={className} />;
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      {id === 'dont-click' && (
        <>
          <ellipse cx="100" cy="132" rx="72" ry="28" fill="#cfc9b8" />
          <path d="M28 118v14c0 36 144 36 144 0v-14" fill="#e9e3d2" />
          <ellipse cx="100" cy="118" rx="72" ry="28" fill="#f7f3e8" />
          <path d="M52 92v22c0 24 96 24 96 0V92" fill="#b3170f" />
          <ellipse cx="100" cy="92" rx="48" ry="21" fill="#ff3b21" />
          <path d="M74 86c10-8 28-10 42-6" fill="none" stroke="#fff" opacity=".8" />
          <path d="M100 52V26M58 60 42 42M142 60l16-18" fill="none" />
        </>
      )}
      {id === 'loading' && (
        <>
          <circle cx="100" cy="90" r="70" fill="#fffcf3" />
          <path d="M100 20a70 70 0 1 1-66 47L100 90Z" fill="#ffe227" />
          <circle cx="100" cy="90" r="34" fill="#2342d8" />
          <text x="100" y="99" textAnchor="middle" fill="#fff" stroke="none" fontSize="25" fontWeight="700" fontFamily="monospace">99%</text>
        </>
      )}
      {id === 'fortune' && (
        <>
          <path d="M52 60h112v30H52Z" fill="#fffcf3" transform="rotate(-8 100 75)" />
          <path d="M22 116c0-50 46-72 80-44-10 16-10 32 0 48-30 22-80 26-80-4Z" fill="#f0a93c" />
          <path d="M178 122c0-50-40-72-70-48 8 16 8 30-2 46 28 22 72 28 72 2Z" fill="#dd8a20" />
          <path d="M40 100c6-16 20-24 34-24" fill="none" stroke="#fff" opacity=".7" />
        </>
      )}
      {id === 'nothing' && (
        <>
          <path d="M48 110h104v50H48Z" fill="#e9e3d2" />
          <path d="M38 96h124v16H38Z" fill="#fffcf3" />
          <circle cx="100" cy="52" r="30" fill="none" strokeDasharray="3 13" />
        </>
      )}
      {id === 'productivity' && (
        <>
          <rect x="24" y="24" width="152" height="134" rx="18" fill="#9fb0ff" />
          {[0, 1, 2].flatMap((r) =>
            [0, 1, 2].map((c) => (
              <g key={`${r}${c}`}>
                <circle cx={56 + c * 44} cy={54 + r * 37} r="15" fill={r === 1 && c === 2 ? '#2342d8' : '#e4e9ff'} strokeWidth="4" />
                {!(r === 1 && c === 2) && <path d={`M${48 + c * 44} ${52 + r * 37}q3-7 10-7`} fill="none" stroke="#fff" />}
              </g>
            )),
          )}
        </>
      )}
      {id === 'nonsense' && (
        <>
          <rect x="22" y="40" width="156" height="104" rx="18" fill="#ffe227" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={38 + i * 43} y="58" width="37" height="68" rx="6" fill="#fffcf3" strokeWidth="4" />
          ))}
          <text x="56" y="103" textAnchor="middle" fontSize="30" stroke="none">🦆</text>
          <text x="99" y="103" textAnchor="middle" fontSize="30" stroke="none">🧦</text>
          <text x="142" y="103" textAnchor="middle" fontSize="30" stroke="none">🥄</text>
          <path d="M178 90h12V46" fill="none" />
          <circle cx="190" cy="38" r="8" fill="#ff6a1a" />
        </>
      )}
    </svg>
  );
}
