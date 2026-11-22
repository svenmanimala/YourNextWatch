import React, { useEffect, useState } from 'react';
import { Film } from 'lucide-react';
import type { PosterTone } from '../types/movie.ts';

interface PosterArtworkProps {
  src: string;
  alt: string;
  title: string;
  year: number;
  tone: PosterTone;
  className?: string;
}

const OFFLINE_PALETTES: Array<{
  bg: string;
  accentText: string;
  accentLine: string;
  orb: string;
}> = [
  {
    bg: 'from-[#180710] via-[#0B0E17] to-[#05060A]',
    accentText: 'text-[#FF3B47]',
    accentLine: 'bg-[#FF1E2D]',
    orb: 'bg-[#FF1E2D]/20'
  },
  {
    bg: 'from-[#071B33] via-[#0B0E17] to-[#05060A]',
    accentText: 'text-[#38BDF8]',
    accentLine: 'bg-[#00A3FF]',
    orb: 'bg-[#00A3FF]/20'
  },
  {
    bg: 'from-[#1B1028] via-[#0B0E17] to-[#05060A]',
    accentText: 'text-[#60A5FA]',
    accentLine: 'bg-[#38BDF8]',
    orb: 'bg-[#38BDF8]/18'
  },
  {
    bg: 'from-[#230B14] via-[#0B0E17] to-[#05060A]',
    accentText: 'text-[#FB7185]',
    accentLine: 'bg-[#FF3B47]',
    orb: 'bg-[#FF3B47]/18'
  },
  {
    bg: 'from-[#062430] via-[#0B0E17] to-[#05060A]',
    accentText: 'text-[#22D3EE]',
    accentLine: 'bg-[#00A3FF]',
    orb: 'bg-[#00A3FF]/18'
  },
  {
    bg: 'from-[#1C1410] via-[#0B0E17] to-[#05060A]',
    accentText: 'text-[#F8FAFC]',
    accentLine: 'bg-[#FF1E2D]',
    orb: 'bg-[#FF1E2D]/16'
  }
];

function hashTitle(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const PosterArtwork: React.FC<PosterArtworkProps> = ({
  src,
  alt,
  title,
  year,
  tone,
  className = ''
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const isGenericPlaceholder = !src || src.startsWith('/src/assets/images/poster_');

  if (failed || isGenericPlaceholder) {
    const hash = hashTitle(`${title}-${year}-${tone}`);
    const palette = OFFLINE_PALETTES[hash % OFFLINE_PALETTES.length];
    const initials = title
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');

    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br ${palette.bg} p-4 ${className}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full blur-2xl ${palette.orb}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-white/10"
        />

        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-300">
            <Film className={`h-3.5 w-3.5 ${palette.accentText}`} aria-hidden="true" />
            <span>Edition</span>
          </span>
          <span className={`font-mono text-[11px] font-semibold tabular-nums ${palette.accentText}`}>
            {year}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="relative my-auto flex items-center justify-center py-4"
        >
          <span className="font-display text-5xl font-bold tracking-tight text-white/12 select-none">
            {initials || 'YNW'}
          </span>
        </div>

        <div className="relative space-y-2 pb-7">
          <div className={`h-0.5 w-8 rounded-full ${palette.accentLine}`} />
          <p className="font-display text-lg font-bold text-[#F8FAFC] leading-tight line-clamp-3">
            {title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B0E17] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/85 via-transparent to-black/20"
      />
    </div>
  );
};
