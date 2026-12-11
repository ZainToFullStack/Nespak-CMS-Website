import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronUp,
  ChevronDown,
  Minimize2,
  Maximize2,
  GripHorizontal
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface DraggableSectionIndicatorProps {
  currentSectionData: {
    number: string;
    title: string;
    id: string;
    labelKey?: string;
  };
  totalSections?: number;
  onPrevSection: () => void;
  onNextSection: () => void;
}

export const DraggableSectionIndicator: React.FC<DraggableSectionIndicatorProps> = ({
  currentSectionData,
  totalSections = 7,
  onPrevSection,
  onNextSection,
}) => {
  const { t } = useLanguage();
  const [isMinimized, setIsMinimized] = useState(false);
  // Position in screen pixels. null means use default initial position
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<HTMLDivElement>(null);
  const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Initialize position on right edge after mount
  useEffect(() => {
    if (typeof window !== 'undefined' && position === null) {
      const initialX = Math.max(16, window.innerWidth - 240);
      const initialY = Math.max(100, Math.floor(window.innerHeight / 2) - 30);
      setPosition({ x: initialX, y: initialY });
    }
  }, [position]);

  const handlePointerDown = (e: React.PointerEvent) => {
    // Only drag from pointer primary button
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    // Don't drag if clicking buttons directly
    if (target.closest('button')) return;

    if (dragRef.current) {
      const rect = dragRef.current.getBoundingClientRect();
      dragOffsetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      setIsDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - dragOffsetRef.current.x;
    const newY = e.clientY - dragOffsetRef.current.y;

    // Constrain within viewport bounds
    const elementWidth = dragRef.current?.offsetWidth || 200;
    const elementHeight = dragRef.current?.offsetHeight || 60;
    const maxX = window.innerWidth - elementWidth - 8;
    const maxY = window.innerHeight - elementHeight - 8;

    setPosition({
      x: Math.min(Math.max(8, newX), Math.max(8, maxX)),
      y: Math.min(Math.max(8, newY), Math.max(8, maxY)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging) {
      setIsDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  if (!position) return null;

  const sectionTitleKeyMap: Record<string, string> = {
    '01': 'sectionHeroTitle',
    '02': 'sectionAboutTitle',
    '03': 'sectionServicesTitle',
    '04': 'sectionProjectsTitle',
    '05': 'sectionCareersTitle',
    '06': 'sectionEndorsementsTitle',
    '07': 'sectionContactTitle',
  };

  const translatedTitle =
    (currentSectionData.labelKey && t(currentSectionData.labelKey) !== currentSectionData.labelKey
      ? t(currentSectionData.labelKey)
      : undefined) ||
    (sectionTitleKeyMap[currentSectionData.number] && t(sectionTitleKeyMap[currentSectionData.number]) !== sectionTitleKeyMap[currentSectionData.number]
      ? t(sectionTitleKeyMap[currentSectionData.number])
      : currentSectionData.title);

  return (
    <aside
      id="draggable-hud-indicator"
      ref={dragRef}
      aria-label="Draggable Section Indicator"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`fixed z-50 select-none touch-none transition-shadow ${
        isDragging ? 'cursor-grabbing scale-105 shadow-red-950/50' : 'cursor-grab'
      }`}
    >
      {isMinimized ? (
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/95 dark:bg-slate-950/95 border border-red-500/40 text-white shadow-2xl backdrop-blur-xl">
          <GripHorizontal className="h-3.5 w-3.5 text-slate-500 hover:text-white transition-colors" />
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-red-400 opacity-70"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
          </div>
          <span className="text-[11px] font-mono font-bold text-red-400">
            {currentSectionData.number}
          </span>
          <span className="text-[9px] text-slate-400 font-mono">/ 0{totalSections}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsMinimized(false);
            }}
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors ml-1 cursor-pointer"
            title={t('expandIndicatorTooltip') || 'Expand Section Navigator'}
            aria-label={t('expandIndicatorTooltip') || 'Expand Section Navigator'}
          >
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>
      ) : (
        /* Exact layout and styling matching user reference screenshot */
        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-950/95 dark:bg-slate-950/95 border border-white/20 text-white shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-red-500/60">
          {/* Drag Handle & Red Indicator Beacon */}
          <div className="flex items-center gap-2">
            <GripHorizontal className="h-3.5 w-3.5 text-slate-500 hover:text-slate-300 transition-colors" />
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-red-400 opacity-70"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
            </div>
          </div>

          {/* Section details with red badge like in reference screenshot */}
          <div className="flex flex-col text-left">
            <div className="inline-block bg-red-700/90 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider w-fit">
              {t('sectionIndicator') || 'SECTION'} {currentSectionData.number} / 0{totalSections}
            </div>
            <span className="text-xs font-bold text-white max-w-[130px] truncate mt-0.5">
              {translatedTitle}
            </span>
          </div>

          {/* Control buttons: Up, Down, Minimize */}
          <div className="flex items-center gap-0.5 border-l border-white/10 pl-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrevSection();
              }}
              className="p-1 rounded hover:bg-white/15 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={t('prevSectionTooltip') || 'Previous Page / Section'}
              aria-label={t('prevSectionTooltip') || 'Previous Page / Section'}
            >
              <ChevronUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNextSection();
              }}
              className="p-1 rounded hover:bg-white/15 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={t('nextSectionTooltip') || 'Next Page / Section'}
              aria-label={t('nextSectionTooltip') || 'Next Page / Section'}
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsMinimized(true);
              }}
              className="p-1 rounded hover:bg-white/15 text-slate-400 hover:text-white transition-colors ml-0.5 cursor-pointer"
              title={t('minimizeIndicatorTooltip') || 'Minimize Section Indicator'}
              aria-label={t('minimizeIndicatorTooltip') || 'Minimize Section Indicator'}
            >
              <Minimize2 className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};
