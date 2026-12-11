import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Globe, Mail, ArrowRight, Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { ThemeToggle } from './ThemeToggle';
import { NespakLogo } from './NespakLogo';
import { SUB_PAGES } from '../subPages';

interface NavbarProps {
  onNavigate?: (id: string) => void;
  activeSection?: string;
}

interface NavItem {
  nameKey: string;
  id: string;
  children: { slug: string; label: string }[];
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection = 'hero' }) => {
  const { language, setLanguage, t, isRtl } = useLanguage();
  const { theme, contrast } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Build nav links with their sub-page children from SUB_PAGES
  const navLinks: NavItem[] = [
    {
      nameKey: 'aboutUs',
      id: 'about',
      children: SUB_PAGES.filter((p) => p.parent === 'about').map((p) => ({ slug: p.slug, label: p.title })),
    },
    {
      nameKey: 'services',
      id: 'services',
      children: SUB_PAGES.filter((p) => p.parent === 'services').map((p) => ({ slug: p.slug, label: p.title })),
    },
    {
      nameKey: 'projects',
      id: 'projects',
      children: SUB_PAGES.filter((p) => p.parent === 'projects').map((p) => ({ slug: p.slug, label: p.title })),
    },
    {
      nameKey: 'careers',
      id: 'careers',
      children: [
        { slug: 'careers', label: 'View All Careers' },
        ...SUB_PAGES.filter((p) => p.parent === 'careers').map((p) => ({ slug: p.slug, label: p.title })),
      ],
    },
    {
      nameKey: 'endorsements',
      id: 'endorsements',
      children: [
        { slug: 'endorsements', label: 'Our Clients Trust' },
        ...SUB_PAGES.filter((p) => p.parent === 'endorsements').map((p) => ({ slug: p.slug, label: p.title })),
      ],
    },
    // {
    //   nameKey: 'contact',
    //   id: 'contact',
    //   children: SUB_PAGES.filter((p) => p.parent === 'contact').map((p) => ({ slug: p.slug, label: p.title })),
    // },
    {
  nameKey: 'contact',
  id: 'contact',
  children: [
    { slug: 'contact', label: 'Contact Us' },
    ...SUB_PAGES.filter((p) => p.parent === 'contact').map((p) => ({ slug: p.slug, label: p.title })),
  ],
},
  ];

  const languages = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'ur', label: 'Urdu', native: 'اردو' },
    { code: 'ar', label: 'Arabic', native: 'العربية' },
  ] as const;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Close dropdowns when route changes
  useEffect(() => {
    setOpenDropdown(null);
    setOpenMobileDropdown(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleTopClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(item.id);
    } else {
      navigate(`/${item.id}`);
    }
  };

  const handleSubClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    setOpenDropdown(null);
    setOpenMobileDropdown(null);
    setIsMobileMenuOpen(false);
    navigate(`/${slug}`);
  };

  const handleMouseEnter = (id: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  return (
    <>
      {/* Primary Top Navigation Bar */}
      <nav
        id="main-navbar"
        aria-label="Main Navigation"
        className="relative z-50 flex w-full items-center justify-between px-4 sm:px-6 lg:px-12 py-3.5 bg-slate-950/70 dark:bg-slate-950/85 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-colors"
      >
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-6 xl:gap-10">
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); navigate('/'); }}
            className="flex items-center cursor-pointer group"
          >
            <NespakLogo />
          </a>

          {/* Desktop Nav Links with Dropdowns */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => {
              const isCurrent = activeSection === item.id;
              const isOpen = openDropdown === item.id;
              const hasChildren = item.children.length > 0;

              return (
                <div
                  key={item.nameKey}
                  className="relative"
                  onMouseEnter={() => hasChildren && handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={(e) =>
                      hasChildren
                        ? setOpenDropdown(isOpen ? null : item.id)
                        : handleTopClick(e, item)
                    }
                    className={`group relative flex items-center gap-1 py-1.5 px-3 rounded-lg text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                      isCurrent
                        // ? 'text-white bg-red-600/20 border border-red-500/40 shadow-sm shadow-red-500/20'
                        // : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {isCurrent && (
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-beacon" />
                    )}
                    {t(item.nameKey)}
                    {hasChildren && (
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-red-400' : 'text-slate-400'
                        }`}
                      />
                    )}
                  </button>

                  {/* Dropdown */}
                  {hasChildren && isOpen && (
                    <div
                      className={`nav-dropdown-panel absolute top-full ${
                        isRtl ? 'right-0' : 'left-0'
                      } mt-2 w-56 overflow-hidden rounded-xl border border-white/15 bg-slate-900/95 backdrop-blur-xl shadow-2xl animate-in fade-in zoom-in-95 duration-150 z-50`}
                    >
                      <div className="border-b border-white/10 px-3.5 py-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                          {t(item.nameKey)}
                        </p>
                      </div>
                      {item.children.map((child) => (
                        <button
                          key={child.slug}
                          type="button"
                          onClick={(e) => handleSubClick(e, child.slug)}
                          className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs text-slate-300 hover:bg-white/10 hover:text-white transition-colors text-left"
                        >
                          <span>{child.label}</span>
                          <ArrowRight className="h-3 w-3 text-slate-500" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Controls: Language + Theme + Contact + Mobile */}
        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle />

          {/* Language Selector */}
          <div className="relative">
            <button
              type="button"
              id="language-selector-button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-red-500/50 text-slate-200 transition-all text-xs font-semibold"
              aria-expanded={isLangOpen}
              aria-label={t('selectLanguage')}
            >
              <Globe className="h-3.5 w-3.5 text-red-500" />
              <span className="uppercase tracking-wider">{language}</span>
            </button>

            {isLangOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsLangOpen(false)} />
                <div
                  className={`language-dropdown-panel absolute ${
                    isRtl ? 'left-0' : 'right-0'
                  } top-10 z-50 w-44 overflow-hidden rounded-xl border border-white/15 bg-slate-900/95 backdrop-blur-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200`}
                >
                  <div className="border-b border-white/10 px-3.5 py-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                      {t('selectLanguage')}
                    </p>
                  </div>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2.5 text-xs transition-colors ${
                        language === lang.code
                          ? 'bg-red-700/25 text-red-400 font-bold'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="font-medium">{lang.label}</span>
                      <span className="text-xs opacity-75 font-normal">{lang.native}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Quick Contact Button */}
          <button
            type="button"
            id="hero-quick-contact-btn"
            onClick={(e) => handleTopClick(e, navLinks[5])}
            className="hidden sm:flex items-center gap-2 rounded-full border border-red-600/40 bg-red-600/10 px-3.5 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-sm"
            aria-label="Contact Us"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{t('contact')}</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex lg:hidden p-2 rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-down Drawer with Accordions */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-drawer lg:hidden relative z-40 bg-slate-900/95 backdrop-blur-2xl border-b border-white/15 px-6 py-5 shadow-2xl animate-in slide-in-from-top duration-300 max-h-[calc(100vh-64px)] overflow-y-auto">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isCurrent = activeSection === item.id;
              const hasChildren = item.children.length > 0;
              const isOpen = openMobileDropdown === item.id;

              return (
                <div key={item.nameKey} className="border-b border-white/5 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (hasChildren) {
                        setOpenMobileDropdown(isOpen ? null : item.id);
                      } else {
                        handleTopClick({ preventDefault: () => {} } as any, item);
                      }
                    }}
                    className={`flex w-full items-center justify-between py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                      isCurrent
                        ? 'text-white bg-red-600/25 border-l-4 border-red-500'
                        : 'text-slate-200 hover:text-red-400'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-red-500" />}
                      {t(item.nameKey)}
                    </span>
                    {hasChildren ? (
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isOpen ? 'rotate-180 text-red-400' : 'text-slate-500'
                        }`}
                      />
                    ) : (
                      <ArrowRight className={`h-4 w-4 ${isCurrent ? 'text-red-400' : 'text-slate-500'}`} />
                    )}
                  </button>

                  {/* Mobile sub-links */}
                  {hasChildren && isOpen && (
                    <div className="ml-3 mt-1 mb-2 flex flex-col gap-1">
                      {item.children.map((child) => (
                        <button
                          key={child.slug}
                          type="button"
                          onClick={(e) => handleSubClick(e, child.slug)}
                          className="flex items-center justify-between py-1.5 px-3 rounded-md text-xs text-slate-300 hover:text-red-400 hover:bg-white/5 text-left transition-colors"
                        >
                          <span>{child.label}</span>
                          <ArrowRight className="h-3 w-3 text-slate-500" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-400">{t('accessibilityOptions')}</span>
            <ThemeToggle compact={false} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;