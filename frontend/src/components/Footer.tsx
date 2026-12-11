import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Award,
  ShieldCheck,
  Building2,
  Globe,
  FileCheck,
  // Send,
  // MailCheck,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  // ChevronRight,   <-- removed
  Compass
} from 'lucide-react';
import { NespakLogo } from './NespakLogo';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../hooks/useContent';

interface FooterContent {
  aboutText?: string;
  address?: string;
  phone?: string;
  email?: string;
  certPec?: string;
  certFidic?: string;
  certGlobal?: string;
  rightsText?: string;
  stateEnterprise?: string;
}

interface FooterProps {
  onNavigate?: (id: string) => void;
}

/* ------------------------------------------------------------------ */
/* Column 3 — Specialized Divisions → Sub-page routes                */
/* ------------------------------------------------------------------ */
const DIVISION_LINKS = [
  { labelKey: 'footerDivWater',        to: '/services/water-agriculture' },
  { labelKey: 'footerDivHighways',     to: '/services/highways-transportation' },
  { labelKey: 'footerDivPorts',        to: '/projects/infrastructure' },
  { labelKey: 'footerDivTransit',      to: '/projects/urban-transit' },
  { labelKey: 'footerDivArchitecture', to: '/services/architecture-planning' },
  { labelKey: 'footerDivEnv',          to: '/services/environmental-public-health' },
  { labelKey: 'footerDivGeo',          to: '/services/geotechnical-engineering' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { data: footerContent } = useContent<FooterContent>('footer_section', {});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }, 1200);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="nespak-footer"
      aria-label="NESPAK Corporate Footer"
      className="relative w-full bg-slate-950 text-slate-300 transition-colors duration-300 border-t border-white/10 overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10 pointer-events-none transition-opacity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/80"></div>
      </div>

      <div className="h-1 w-full bg-gradient-to-r from-red-800 via-red-600 to-[#831719]"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 pt-6 sm:pt-7 pb-4 sm:pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-8 border-b border-white/10">

          {/* Column 1 */}
          <div className="lg:col-span-4 space-y-5">
            <div className="cursor-pointer" onClick={scrollToTop}>
              <NespakLogo size="md" />
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {footerContent.aboutText || t('footerAboutParagraph')}
            </p>

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <ShieldCheck className="h-4 w-4 text-red-500 flex-shrink-0" />
                <span>{footerContent.certPec || t('footerCertPec')}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Award className="h-4 w-4 text-red-500 flex-shrink-0" />
                <span>{footerContent.certFidic || t('footerCertFidic')}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Globe className="h-4 w-4 text-red-500 flex-shrink-0" />
                <span>{footerContent.certGlobal || t('footerCertGlobal')}</span>
              </div>
            </div>

            <div className="pt-3">
              <p className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                {t('footerTenderAlerts')}
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t('footerTenderPlaceholder')}
                  className="footer-input w-full text-xs px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="flex items-center justify-center px-3 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white transition-colors text-xs font-bold"
                  aria-label={t('footerTenderAlerts')}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </button>
              </form>
              {isSubscribed && (
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                  <CheckCircle2 className="h-3 w-3" />
                  {t('footerTenderSuccess')}
                </p>
              )}
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-red-500">
              {t('footerQuickNav')}
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className=" hover:translate-x-1 inline-block transition-all">
                  {t('footerAbout')}
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className=" hover:translate-x-1 inline-block transition-all">
                  {t('footerServices')}
                </a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} className=" hover:translate-x-1 inline-block transition-all">
                  {t('footerProjects')}
                </a>
              </li>
              <li>
                <a href="#endorsements" onClick={(e) => handleNavClick(e, 'endorsements')} className="hover:translate-x-1 inline-block transition-all">
                  {t('footerEndorsements')}
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="hover:translate-x-1 inline-block transition-all">
                  {t('footerContact')}
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="hover:translate-x-1 inline-block transition-colors">
                  {t('footerJourney')}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Specialized Divisions (now links to sub-pages) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-red-500">
              {t('footerDivisions')}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {DIVISION_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block hover:translate-x-1 transition-all"
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-red-500">
              {t('footerHQ')}
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Building2 className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">{t('footerHeadOfficeLahore')}</p>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {footerContent.address || t('headquartersLocation')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">{t('footerRegionalHubs')}</p>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {t('footerRegionalHubsList')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-red-500 flex-shrink-0" />
                <div>
                  <a href={`tel:${(footerContent.phone || '+92 (42) 99090000').replace(/[^+\d]/g, '')}`}>
                    {footerContent.phone || '+92 (42) 99090000'}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-red-500 flex-shrink-0" />
                <div>
                  <a href={`mailto:${footerContent.email || 'info@nespak.com.pk'}`}>
                    {footerContent.email || 'info@nespak.com.pk'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Globe className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-medium text-slate-400">
                    <span className="text-red-400 font-semibold">{t('footerOverseasOffices')}</span> {t('footerOverseasList')}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="text-center md:text-left">
            <p>
              &copy; 1973&ndash;2026 <strong className="text-white font-medium">{t('companyName')} {t('companySub')}</strong>. {footerContent.rightsText || t('footerRights')}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              {footerContent.stateEnterprise || t('footerStateEnterprise')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
            <span className="transition-colors">{t('footerPrivacy')}</span>
            <span className="text-slate-400">&bull;</span>
            <span className="transition-colors">{t('footerTerms')}</span>
            <span className="text-slate-400">&bull;</span>
            <span className="transition-colors">{t('footerFidic')}</span>
            <span className="text-slate-400">&bull;</span>
            <span className="transition-colors">{t('footerWhistle')}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/50 text-xs text-slate-300 hover:text-white transition-all focus:outline-none"
            aria-label={t('scroll')}
          >
            <span>{t('scroll')}</span>
            <ArrowUp className="h-3.5 w-3.5 text-red-500" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
