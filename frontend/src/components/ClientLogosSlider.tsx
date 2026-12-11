import React from 'react';
import { useContent } from '../hooks/useContent';

// ═══════════════════════════════════════════════════════════════
//  Client Logos Slider — Self-contained component
//  Just import and use <ClientLogosSlider /> anywhere.
//  All logo URLs are defined inside this file.
// ═══════════════════════════════════════════════════════════════

const CLIENT_LOGOS: string[] = [
  'https://nespak.com.pk/img/clients/01.jpg',
  'https://nespak.com.pk/img/clients/02.jpg',
  'https://nespak.com.pk/img/clients/04.jpg',
  'https://nespak.com.pk/img/clients/05.jpg',
  'https://nespak.com.pk/img/clients/06.jpg',
  'https://nespak.com.pk/img/clients/10.jpg',
  'https://nespak.com.pk/img/clients/13.JPG',
  'https://nespak.com.pk/img/clients/19.jpg',
  'https://nespak.com.pk/img/clients/23.jpg',
  'https://nespak.com.pk/img/clients/31.jpg',
];

interface ClientLogosSliderProps {
  speed?: number;        // seconds for a full loop (default 40)
  reverse?: boolean;     // scroll direction
}

export const ClientLogosSlider: React.FC<ClientLogosSliderProps> = ({
  speed = 40,
  reverse = false,
}) => {
  const { data: logosData } = useContent<any>('client_logos_section', { items: [] });
  const logos = logosData.items?.length ? logosData.items : CLIENT_LOGOS;
  // Duplicate the logos so the loop is seamless
  const duplicatedLogos = [...logos, ...logos];

  return (
    <section
      aria-label="Major Clients"
      className="relative w-full py-8 sm:py-10 lg:py-12 bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      {/* Top red accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Header block */}
        <div className="mb-7 sm:mb-8 lg:mb-10 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-red-600" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              Our Clients
            </p>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
            Major Clients
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
            Trusted by Pakistan&rsquo;s leading public institutions, development
            authorities, and international partners &mdash; from federal ministries
            and provincial departments to global engineering firms. These long-standing
            relationships reflect five decades of consistent, reliable, and
            high-quality engineering service.
          </p>
        </div>
      </div>

      {/* Logos slider — full width for seamless edge-to-edge scroll */}
      <div className="client-logo-slider relative w-full overflow-hidden py-6 sm:py-8">
        {/* Edge fade gradients — blend with the section background */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-32 z-10 bg-gradient-to-r from-slate-900 dark:from-slate-950 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-32 z-10 bg-gradient-to-l from-slate-900 dark:from-slate-950 to-transparent" />

        <div
          className={`client-slider-track flex items-center gap-12 sm:gap-16 lg:gap-20 ${
            reverse ? 'client-slider-reverse' : ''
          }`}
          style={{
            animationDuration: `${speed}s`,
          }}
        >
          {duplicatedLogos.map((src, idx) => (
            <div
              key={`${idx}-${src}`}
              className="client-logo flex-shrink-0 flex items-center justify-center"
            >
              <img
                src={src}
                alt={`Client logo ${idx + 1}`}
                loading="lazy"
                className="h-16 sm:h-20 md:h-24 w-auto max-w-[180px] object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogosSlider;
