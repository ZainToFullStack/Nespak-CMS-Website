import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useContent } from '../hooks/useContent';

// ═══════════════════════════════════════════════════════════════
//  NESPAK Sectors — horizontal slider with click arrows
//  No auto-slide. Each arrow click moves by 4 cards (one page).
// ═══════════════════════════════════════════════════════════════

interface Sector {
  slug: string;
  title: string;
  description: string;
  image: string;
}

const SECTORS: Sector[] = [
  {
    slug: 'architecture-planning',
    title: 'Architecture & Planning',
    description: 'Urban master plans, landmark public buildings, and smart city infrastructure.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/architecture-sector-800.jpg',
  },
  {
    slug: 'agriculture',
    title: 'Agriculture',
    description: 'Irrigation systems, land development, and modern farming infrastructure.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/agriculture-sector-800.jpg',
  },
  {
    slug: 'building-services',
    title: 'Building Services',
    description: 'HVAC, MEP, fire safety, and integrated smart building systems.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/building-services-sector-800.jpg',
  },
  {
    slug: 'communication',
    title: 'Communication',
    description: 'Transport corridors, highways, bridges, traffic studies, airports, rail, and communication infrastructure planning.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/transportation-sector-800.jpg',
  },
  {
    slug: 'energy',
    title: 'Energy',
    description: 'Thermal, hydropower, nuclear, transmission lines, and grid modernization.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/energy-sector-800.jpg',
  },
  {
    slug: 'environment',
    title: 'Environment',
    description: 'Environmental impact assessments, sustainability, and climate resilience.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/environment-sector-800.jpg',
  },
  {
    slug: 'gis',
    title: 'Geographical Information System',
    description: 'GIS mapping, spatial analysis, and digital geography portals.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/geographical-information-system-sector-800.jpg',
  },
  {
    slug: 'industry',
    title: 'Industry',
    description: 'Industrial estates, manufacturing facilities, and process engineering.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/industrial-sector-800.jpg',
  },
  {
    slug: 'information-technology',
    title: 'Information Technology',
    description: 'Enterprise IT, digital platforms, and engineering software systems.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/it-gis-sector-800.jpg',
  },
  {
    slug: 'oil-gas-petrochemical',
    title: 'Oil, Gas & Petrochemical',
    description: 'Refineries, pipelines, storage terminals, and petrochemical plants.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/oil-gas-petrochemical-sector-800.jpg',
  },
  {
    slug: 'public-health-engineering',
    title: 'Public Health Engineering',
    description: 'Water supply, sanitation, wastewater treatment, and solid waste management.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/public-health-engineering-sector-800.jpg',
  },
  {
    slug: 'water-resources-dam-engineering',
    title: 'Water Resources Development & Dam Engineering',
    description: 'Dams, barrages, canals, and flood management infrastructure.',
    image: 'https://nespak.com.pk/img/Overview/modern/optimized/water-resources-dam-engineering-sector-800.jpg',
  },
];

const CARDS_PER_PAGE = 4;

export const NespakSectors: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const navigate = useNavigate();
  const { data: sectorsData } = useContent<any>('sectors_section', { items: [] });
  const sectors = sectorsData.items?.length ? sectorsData.items : SECTORS;
  const totalPages = Math.ceil((sectorsData.items?.length || SECTORS.length) / CARDS_PER_PAGE);

  const scrollToPage = (newPage: number) => {
    const clamped = Math.max(0, Math.min(newPage, totalPages - 1));
    setPage(clamped);

    const track = trackRef.current;
    if (!track) return;

    // Scroll by one full page width
    const card = track.querySelector<HTMLElement>('[data-sector-card]');
    if (!card) return;

    const cardWidth = card.offsetWidth;
    const gap = 24; // matches gap-6 (1.5rem = 24px)
    const distance = (cardWidth + gap) * CARDS_PER_PAGE * clamped;

    track.scrollTo({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="sectors"
      aria-label="NESPAK Sectors"
      className="sectors-section relative w-full py-8 sm:py-10 lg:py-12 overflow-hidden transition-colors duration-300"
    >
      {/* Top red accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* ═══════════════════════════════════════════════════════ */}
        {/* HEADER                                                  */}
        {/* ═══════════════════════════════════════════════════════ */}
        <div className="mb-6 sm:mb-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="sectors-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              NESPAK Sectors
            </h2>
            <div className="mt-2 h-[3px] w-12 bg-red-600 rounded-full" />
            <p className="sectors-subheading mt-3 text-sm sm:text-base leading-relaxed">
              Explore NESPAK's core engineering and consultancy sectors across
              infrastructure, environment, energy, water, technology, and planning.
            </p>
          </div>

          {/* Arrow controls — top-right, matching screenshot */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => scrollToPage(page - 1)}
              disabled={page === 0}
              aria-label="Previous sectors"
              className={`sectors-arrow sectors-arrow-prev flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                page === 0
                  ? 'sectors-arrow-disabled opacity-40 cursor-not-allowed'
                  : 'sectors-arrow-active cursor-pointer'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToPage(page + 1)}
              disabled={page >= totalPages - 1}
              aria-label="Next sectors"
              className={`sectors-arrow sectors-arrow-next flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                page >= totalPages - 1
                  ? 'sectors-arrow-disabled opacity-40 cursor-not-allowed'
                  : 'sectors-arrow-active cursor-pointer'
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════ */}
        {/* SLIDER TRACK                                            */}
        {/* ═══════════════════════════════════════════════════════ */}
        <div
          ref={trackRef}
          className="sectors-track flex gap-5 overflow-x-auto scroll-smooth pb-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {sectors.map((sector: Sector) => (
            <article
              key={sector.title}
              data-sector-card
              className="sector-card group relative flex-shrink-0 w-[260px] sm:w-[280px] lg:w-[310px] h-[360px] sm:h-[390px] lg:h-[420px] overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-all duration-500"
            >
              {/* Background image */}
              <img
                src={sector.image}
                alt={sector.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Bottom gradient (always visible for legibility) */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

              {/* Hover overlay (frosted glass effect like screenshot 2) */}
              <div className="sector-hover-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10 flex h-full flex-col justify-end p-5">
                {/* Normal state: title pill at bottom */}
                <div className="sector-title-pill transition-all duration-500 group-hover:opacity-0 group-hover:-translate-y-2">
                  <div className="inline-block rounded-xl bg-white/15 backdrop-blur-md border border-white/20 px-4 py-3">
                    <h3 className="sector-title text-base sm:text-lg font-bold leading-snug text-white">
                      {sector.title}
                    </h3>
                  </div>
                </div>

                {/* Hover state: title + description + READ MORE */}
                <div className="absolute left-5 right-5 top-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <h3 className="sector-title-hover text-lg sm:text-xl font-bold leading-snug">
                    {sector.title}
                  </h3>
                </div>

                <div className="absolute left-5 right-5 bottom-5 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150 translate-y-2 group-hover:translate-y-0">
                  <p className="sector-desc text-xs sm:text-sm leading-relaxed mb-4">
                    {sector.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/sectors/${sector.slug}`)}
                    className="sector-readmore inline-flex items-center gap-2 rounded-lg bg-red-700 hover:bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NespakSectors;
