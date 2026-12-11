import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Award,
  Users,
  TrendingUp,
  Calendar,
  X,
  BookOpen,
  CheckCircle,
  Globe2,
  Building2,
  ShieldAlert,
  Compass
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useContent } from '../hooks/useContent';

interface AboutSectionContent {
  headline?: string;
  paragraph?: string;
  imageUrl?: string;
  since1973?: string;
  headquarters?: string;
  headquartersLocation?: string;
  established?: string;
  employees?: string;
  turnover?: string;
  countriesServed?: string;
  pillars?: Array<{ title?: string; description?: string; desc?: string }>;
}

export const NespakSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();
  const { theme } = useTheme();
  // ✅ Fetch dynamic content from backend
  // const { data: aboutContent } = useContent<AboutSectionContent>('about_section', {});


  const { data: aboutContent } = useContent<AboutSectionContent>('about_section', { headline: "", paragraph: "", pillars: [] });
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const stats = [
    { icon: <Calendar className="h-5 w-5 text-red-600" />, labelKey: 'established', value: aboutContent.established || '1973' },
    { icon: <Users className="h-5 w-5 text-red-600" />, labelKey: 'employees', value: aboutContent.employees || '3,000+' },
    { icon: <TrendingUp className="h-5 w-5 text-red-600" />, labelKey: 'turnover', value: aboutContent.turnover || '$352B+' },
    { icon: <Globe2 className="h-5 w-5 text-red-600" />, labelKey: 'countriesServed', value: aboutContent.countriesServed || '38+' },
  ];

  const fallbackPillars = [
    {
      title: t('pillar1Title'),
      desc: t('pillar1Desc'),
    },
    {
      title: t('pillar2Title'),
      desc: t('pillar2Desc'),
    },
    {
      title: t('pillar3Title'),
      desc: t('pillar3Desc'),
    },
  ];
  const pillars = aboutContent.pillars?.length
    ? aboutContent.pillars.map((pillar) => ({ title: pillar.title || '', desc: pillar.description || pillar.desc || '' }))
    : fallbackPillars;

  return (
    <section
      id="about"
      aria-label="About Us"
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40"></div>

      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-15 pointer-events-none transition-opacity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900 dark:from-slate-950 dark:via-slate-950/92 dark:to-slate-950"></div>
      </div>

      <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-6 max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-red-600"></div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              {t('aboutSection')}
            </p>
          </div>

          {/* ✅ Dynamic Headline */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
            {aboutContent.headline || t('aboutHeadline')}
          </h2>

          <div className="mt-3 h-1 w-20 bg-gradient-to-r from-red-600 to-transparent rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* ✅ Dynamic Paragraph */}
            <p className="text-sm sm:text-base leading-relaxed text-slate-300 mb-6">
              {aboutContent.paragraph || t('aboutParagraph')}
            </p>

            <div className="space-y-3.5 mb-8">
              {pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                >
                  <div className="flex-shrink-0 mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-600/20 text-red-500">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                id="about-read-story-btn"
                onClick={() => setIsModalOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-lg bg-red-700 hover:bg-red-600 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{t('readFullStory')}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl group">
              <img
                src={aboutContent.imageUrl || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtw8woCgZtLQWj2Oo6JzUdYtao2R6zLI2J9kijwRSirA&s=10"}
                alt="NESPAK Engineering Excellence"
                className="h-72 sm:h-80 lg:h-96 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

              <div className="absolute top-4 right-4 flex items-center gap-2 rounded-lg bg-red-700 px-3.5 py-1.5 text-xs font-bold tracking-widest text-white shadow-lg">
                <Award className="h-4 w-4" />
                <span>{aboutContent.since1973 || t('since1973')}</span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 backdrop-blur-md bg-slate-950/80 border-t border-white/10">
                <p className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-0.5">
                  {aboutContent.headquarters || t('headquarters')}
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-200">
                  {aboutContent.headquartersLocation || t('headquartersLocation')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-5 pt-4 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm transition-all hover:border-red-500/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-slate-950/80 border border-white/10">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {t(stat.labelKey)}
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-white">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Code remains EXACTLY the same as your original */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 p-5 bg-slate-950/60">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-700/20 border border-red-500/30 text-red-500">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                    {t('ourJourney')}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {t('storyOfNespak')}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-white hover:bg-red-600 transition-colors"
                aria-label={t('closeStory')}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6 text-sm leading-relaxed text-slate-300">
              <div className="rounded-xl border-l-4 border-red-600 bg-white/[0.03] p-4 italic text-slate-200 text-xs sm:text-sm">
                {t('storyQuote')}
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase text-white mb-1.5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500"></span>
                  {t('foundingVision')}
                </h4>
                <p>{t('foundingVisionText')}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase text-white mb-1.5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500"></span>
                  {t('buildingTalent')}
                </h4>
                <p>{t('buildingTalentText')}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase text-white mb-1.5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500"></span>
                  {t('fiveDecades')}
                </h4>
                <p>{t('fiveDecadesText')}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase text-white mb-1.5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500"></span>
                  {t('futureAhead')}
                </h4>
                <p>{t('futureAheadText')}</p>
              </div>

              <div className="pt-2 border-t border-white/10">
                <h4 className="text-sm font-bold uppercase text-white mb-3">
                  {t('coreValues')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="font-bold text-red-400 block mb-0.5">{t('integrity')}</span>
                    <span>{t('integrityText')}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="font-bold text-red-400 block mb-0.5">{t('innovation')}</span>
                    <span>{t('innovationText')}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="font-bold text-red-400 block mb-0.5">{t('excellence')}</span>
                    <span>{t('excellenceText')}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="font-bold text-red-400 block mb-0.5">{t('nationalService')}</span>
                    <span>{t('nationalServiceText')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-slate-950/60 p-4">
              <span className="text-xs text-slate-500">{t('isoAccredited')}</span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-md bg-red-700 hover:bg-red-600 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
              >
                {t('closeStory')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default NespakSection;
