import { useState } from 'react';
import type { PhotoTone } from '../photos';

interface PhotoFrameProps {
  url: string;
  alt: string;
  tone?: PhotoTone;
  className?: string;
  imgClassName?: string;
  objectPositionClass?: string;
  caption?: string;
  compact?: boolean;
  priority?: boolean;
}

const TONE_STYLES: Record<PhotoTone, string> = {
  linen: 'bg-gradient-to-br from-[#F3EFE8] via-[#EBE4D8] to-[#E2D9C9]',
  stone: 'bg-gradient-to-br from-[#ECE8E1] via-[#E3DDD2] to-[#D8D0C2]',
  sand: 'bg-gradient-to-br from-[#EFE9DF] via-[#E6DDD0] to-[#DCD1BF]',
  ivory: 'bg-gradient-to-br from-[#F7F4EE] via-[#EFEAE0] to-[#E5DDD0]',
};

export function PhotoFrame({
  url,
  alt,
  tone = 'linen',
  className = '',
  imgClassName = '',
  objectPositionClass = 'object-[50%_20%]',
  caption = 'Foto em breve',
  compact = false,
  priority = false,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);
  const trimmedUrl = url.trim();
  const showImage = trimmedUrl.length > 0 && !failed;

  if (showImage) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE7DE] ${className}`}>
        <img
          src={trimmedUrl}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-700 ease-out ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${TONE_STYLES[tone]} ${className}`}
      role="img"
      aria-label={`${alt} — ${caption}`}
    >
      {/* Subtle inner editorial hairline frame */}
      <div
        className={`pointer-events-none absolute border border-[#1C1A18]/8 ${
          compact ? 'inset-3' : 'inset-4 sm:inset-5'
        }`}
        aria-hidden="true"
      />

      {/* Delicate centered caption */}
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <span
          className="h-px w-8 bg-[#B59970]/70"
          aria-hidden="true"
        />
        <span className="font-serif text-base font-light tracking-[0.06em] text-[#5A534B] sm:text-lg">
          {caption}
        </span>
        <span
          className="h-px w-8 bg-[#B59970]/70"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
