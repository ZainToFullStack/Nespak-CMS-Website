import React from 'react';

interface NespakLogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const NespakLogo: React.FC<NespakLogoProps> = ({
  className = 'h-10',
  showSubtitle = true,
  size = 'md',
}) => {
  const emblemSizes = {
    sm: 'h-8 w-12',
    md: 'h-10 w-16',
    lg: 'h-14 w-22',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official NESPAK 6-Block Geometric Emblem */}
      <div
        className={`relative flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300 ${emblemSizes[size]}`}
      >
        <svg
          viewBox="0 0 660 395"
          className="w-full h-full drop-shadow-md"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Row 1: N - E - S */}
          {/* Block N */}
          <path
            d="M 30 20 L 130 20 A 42 42 0 0 0 214 20 L 214 185 L 114 185 A 42 42 0 0 0 30 185 Z"
            fill="#831719"
          />

          {/* Block E */}
          <path
            d="M 239 20 L 424 20 L 424 45 C 382 45 382 98 424 98 C 382 98 382 158 424 158 L 424 185 L 239 185 Z"
            fill="#831719"
          />

          {/* Block S */}
          <path
            d="M 449 20 L 588 20 C 588 62 628 62 634 62 L 634 185 L 590 185 C 545 185 545 140 495 140 C 449 140 449 98 449 98 C 485 98 485 62 449 62 Z"
            fill="#831719"
          />

          {/* Row 2: P - A - K */}
          {/* Block P */}
          <path
            d="M 30 215 L 214 215 L 214 278 C 150 278 150 375 110 375 L 30 375 Z M 162 245 C 162 238 156 232 148 232 L 115 232 L 115 264 L 148 264 C 156 264 162 258 162 245 Z"
            fill="#831719"
            fillRule="evenodd"
          />

          {/* Block A */}
          <path
            d="M 256 215 L 407 215 L 424 375 L 366 375 C 366 332 297 332 297 375 L 239 375 Z"
            fill="#831719"
          />

          {/* Block K */}
          <path
            d="M 449 215 L 634 215 L 634 262 C 592 262 592 312 634 312 L 634 375 L 568 375 C 568 335 508 335 508 375 L 449 375 Z"
            fill="#831719"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5">
          <span className="text-xl font-black tracking-wider uppercase  dark:text- high-contrast:text-black high-contrast:dark:text-white leading-none">
            NESPAK
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#831719]"></span>
        </div>
        {showSubtitle && (
          <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400 high-contrast:text-slate-900 high-contrast:dark:text-slate-200 leading-tight mt-0.5">
            National Engineering Services
          </span>
        )}
      </div>
    </div>
  );
};

