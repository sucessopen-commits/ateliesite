import { ATELIER_CONFIG } from '../config';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'center';
  className?: string;
}

export function BrandMark({
  size = 'sm',
  align = 'left',
  className = '',
}: BrandMarkProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  const titleClasses =
    size === 'lg'
      ? 'text-[2.75rem] sm:text-[3.75rem] leading-[0.95] tracking-[0.14em]'
      : size === 'md'
        ? 'text-[1.75rem] leading-[0.98] tracking-[0.14em]'
        : 'text-[1.25rem] leading-[0.98] tracking-[0.12em]';

  const subClasses =
    size === 'lg'
      ? 'text-xs sm:text-[13px] tracking-[0.16em] mt-3'
      : size === 'md'
        ? 'text-[11px] tracking-[0.14em] mt-1.5'
        : 'text-[10px] tracking-[0.12em] mt-1';

  return (
    <span className={`inline-flex flex-col ${alignment} ${className}`}>
      <span
        className={`font-serif font-light text-[#1C1A18] whitespace-nowrap ${
          align === 'center' ? 'pl-[0.12em]' : ''
        } ${titleClasses}`}
      >
        {ATELIER_CONFIG.atelierName}
      </span>
      <span
        className={`font-sans font-light text-[#5A534B] whitespace-nowrap ${subClasses}`}
      >
        por {ATELIER_CONFIG.stylistName}
      </span>
    </span>
  );
}
