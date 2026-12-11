import React from 'react';
import { Star, ShieldCheck, Quote, Building2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../hooks/useContent';

interface Endorsement {
  quote: string;
  name: string;
  role: string;
  tag: string;
  verified: string;
  icon: string;
}

const endorsementIcons: Record<string, React.ReactNode> = {
  building: <Building2 className="h-6 w-6 text-red-500" />,
  shield: <ShieldCheck className="h-6 w-6 text-red-500" />,
};

export const ClientEndorsements: React.FC = () => {
  const { t } = useLanguage();
  const { data: endorsementsData } = useContent<any>('endorsements_section', { items: [] });
  const fallbackEndorsements: Endorsement[] = [
    {
      quote: t('endorsement1Quote'), name: t('endorsement1Name'), role: t('endorsement1Role'), icon: 'building',
      tag: 'Water & Power',
      verified: 'Key National Partner',
    },
    {
      quote: t('endorsement2Quote'), name: t('endorsement2Name'), role: t('endorsement2Role'), icon: 'building',
      tag: 'Highways & Motorways',
      verified: 'Apex Infrastructure Client',
    },
    {
      quote: t('endorsement3Quote'), name: t('endorsement3Name'), role: t('endorsement3Role'), icon: 'building',
      tag: 'Mass Urban Transit',
      verified: 'Rapid Metro Partner',
    },
  ];
  const endorsements: Endorsement[] = endorsementsData.items?.length ? endorsementsData.items : fallbackEndorsements;

  return (
    <section
      id="endorsements"
      aria-label="Institutional Endorsements and Client Trust"
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40"></div>

      {/* Background Institutional Architecture Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-15 pointer-events-none transition-opacity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/92 to-slate-950"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Section Header with balanced heading typography */}
        <div className="mb-6 text-center max-w-3xl mx-auto">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-600/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-500">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{t('endorsements')}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
            {t('endorsementsTitle')}
          </h2>

          <p className="mt-2 text-sm sm:text-base text-slate-400">
            {t('endorsementsSubtitle')}
          </p>
        </div>

        {/* 3-Column Endorsements Grid (fills space, establishes authority) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {endorsements.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-slate-900/80 p-6 backdrop-blur-md shadow-lg transition-all duration-300 hover:border-red-500/40 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Quote Icon watermark */}
              <div className="absolute top-4 right-4 text-white/5 pointer-events-none">
                <Quote className="h-12 w-12" />
              </div>

              <div>
                {/* 5-Star Assurance */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                  <span className="text-[11px] font-bold text-slate-400 ml-2">5.0 / 5.0</span>
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300 mb-6 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Org Info */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-slate-950/80 border border-white/10 text-red-500">
                  {endorsementIcons[item.icon] || endorsementIcons.building}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {item.role}
                  </p>
                  <p className="text-[10px] text-red-400">{item.tag} · {item.verified}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientEndorsements;
