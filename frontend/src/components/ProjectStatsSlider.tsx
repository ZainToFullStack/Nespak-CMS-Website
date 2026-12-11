import React from 'react';
import { useContent } from '../hooks/useContent';

// ═══════════════════════════════════════════════════════════════
//  Project Stats Slider — infinite right-to-left marquee
//  Never pauses on hover. Self-contained component.
// ═══════════════════════════════════════════════════════════════

interface StatItem {
  value: string;
  label: string;
  subtitle: string;
}

const STATS: StatItem[] = [
  {
    value: '4,513',
    label: 'Completed Projects',
    subtitle: '28 Local and 585 Overseas projects',
  },
  {
    value: '5,081',
    label: 'Total Projects',
    subtitle: 'Total Ongoing and Completed',
  },
  {
    value: '568',
    label: 'Ongoing Projects',
    subtitle: '543 Local and 25 Overseas projects',
  },
];

interface ProjectStatsSliderProps {
  speed?: number; // seconds per full loop (default 40)
}

interface ProjectStatsContent {
  headerTitle?: string;
  headerParagraph?: string;
  items?: StatItem[];
}

export const ProjectStatsSlider: React.FC<ProjectStatsSliderProps> = ({
  speed = 40,
}) => {
  const { data: statsData } = useContent<ProjectStatsContent>('project_stats_section', { items: [] });
  const stats = statsData.items?.length ? statsData.items : STATS;
  const headerTitle = statsData.headerTitle || 'A Legacy of Delivery Across 38+ Countries';
  const headerParagraph = statsData.headerParagraph || 'Since 1973, NESPAK has delivered more than 5,000 engineering projects across Pakistan and 38+ countries — from the deep-sea Gwadar Port and Karachi Coastal Highway to the Diamer-Bhasha Dam, the Lahore Orange Line Metro, and the Sahiwal Supercritical Power Plant. Our portfolio spans every province of Pakistan and major infrastructure corridors across the Middle East, Africa, and Central Asia.';
  // Duplicate the stats so the loop is seamless
  const duplicatedStats = [...stats, ...stats, ...stats, ...stats];

  return (
    <section
      id="project-stats"
      aria-label="NESPAK Project Statistics"
      className="relative w-full py-12 sm:py-16 lg:py-20 overflow-hidden transition-colors duration-300 stats-section"
    >
      {/* Top red accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />

      {/* Ambient red glow behind the slider */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 h-72 w-72 rounded-full bg-red-600/5 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 h-72 w-72 rounded-full bg-blue-600/5 blur-[120px]" />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* HEADER BLOCK                                                */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 mb-10 sm:mb-12">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center gap-3">
          <div className="h-[2px] w-10 bg-red-600" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
            Our Work achievement
          </p>
        </div>

        {/* Main Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight leading-tight max-w-3xl stats-heading">
          {headerTitle}
        </h2>

        {/* Paragraph */}
        <p className="mt-4 text-sm sm:text-base leading-relaxed max-w-3xl stats-paragraph">
          {headerParagraph}
        </p>
      </div>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* SLIDER                                                      */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div className="stats-slider relative w-full overflow-hidden py-2">
        {/* Edge fade gradients — blend with section background */}
        <div className="stats-slider-fade-left pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10" />
        <div className="stats-slider-fade-right pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10" />

        <div
          className="stats-slider-track flex items-stretch gap-6"
          style={{ animationDuration: `${speed}s` }}
        >
          {duplicatedStats.map((stat, idx) => (
            <article
              key={`${idx}-${stat.value}`}
              className="stats-card group relative flex-shrink-0 w-[320px] sm:w-[360px] overflow-hidden rounded-2xl border p-6 shadow-lg transition-colors duration-300"
            >
              {/* Corner red glow (subtle) */}
              <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-red-600/10 blur-3xl" />

              {/* Red-to-blue top accent line */}
              <div className="mb-5 h-[3px] w-full rounded-full bg-gradient-to-r from-red-600 via-red-500 to-blue-500" />

              {/* Big number with subtle vertical gradient */}
              <p className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-b bg-clip-text text-transparent leading-none stats-number">
                {stat.value}
              </p>

              {/* Short red dash under the number */}
              <div className="mt-3 h-[2px] w-8 bg-red-600" />

              {/* Label */}
              <p className="mt-3 text-sm font-bold uppercase tracking-wider stats-label">
                {stat.label}
              </p>

              {/* Subtitle */}
              <p className="mt-1.5 text-xs leading-relaxed stats-subtitle">
                {stat.subtitle}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectStatsSlider;
