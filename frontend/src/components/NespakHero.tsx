import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Building
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useContent } from '../hooks/useContent';

interface HomeHeroContent {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  imageUrl?: string;
  heroBadgeText?: string;
  statText?: string;
  locationText?: string;
}

interface NespakHeroProps {
  onNavigate?: (id: string) => void;
  activeSection?: string;
}

export const NespakHero: React.FC<NespakHeroProps> = ({ onNavigate, activeSection = 'hero' }) => {
  const { t } = useLanguage();
  const { theme, contrast } = useTheme();
  // ✅ Fetch dynamic content from backend
  // const { data: heroContent } = useContent<HomeHeroContent>('home_hero', {});


  const { data: heroContent } = useContent<HomeHeroContent>('home_hero', { title: "", subtitle: "", buttonText: "", imageUrl: "", heroBadgeText: "", statText: "", locationText: "" });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const slideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 5 High-Definition Finite Engineering Slides
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1581094480465-4e6c25fb4a52?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      tagKey: 'slide1Tag',
      titleKey: 'slide1Title',
      subKey: 'slide1Sub',
      location: 'Karachi, Sindh',
      stat: '45 km 6-Lane Corridor',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=2070&auto=format&fit=crop',
      tagKey: 'slide2Tag',
      titleKey: 'slide2Title',
      subKey: 'slide2Sub',
      location: 'Gilgit-Baltistan',
      stat: '4,500 MW Hydropower',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop',
      tagKey: 'slide3Tag',
      titleKey: 'slide3Title',
      subKey: 'slide3Sub',
      location: 'Cholistan Desert',
      stat: '1,000 MW Solar Complex',
    },
    {
      id: 4,
      image: 'https://plus.unsplash.com/premium_photo-1681823111313-60e82cbd7f32?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      tagKey: 'slide4Tag',
      titleKey: 'slide4Title',
      subKey: 'slide4Sub',
      location: 'Lahore, Punjab',
      stat: '250,000 Daily Commuters',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
      tagKey: 'slide5Tag',
      titleKey: 'slide5Title',
      subKey: 'slide5Sub',
      location: 'Nationwide & Global',
      stat: '50+ Years Engineering',
    },
  ];

  // Track top scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Finite Automated Picture Slider: rotates exactly every 5 seconds
  useEffect(() => {
    if (!isPlaying) return;

    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, [isPlaying, slides.length]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative w-full min-h-[90vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-slate-950 font-sans text-white select-none">
      {/* Scroll Progress Bar at very top */}
      <div
        className="fixed top-0 left-0 z-[100] h-[3px] bg-red-600 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* Automated Finite Background Picture Slider */}
      <div
        id="hero-slider-container"
        className="absolute inset-0 z-0 overflow-hidden"
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out bg-cover bg-center ${
              idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
            style={{
              backgroundImage: `url('${heroContent.imageUrl || slide.image}')`,
              transition: 'opacity 1s ease-in-out, transform 8s ease-out',
            }}
          >
            <div className="hero-gradient-overlay-primary absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/55 to-slate-950/20 dark:from-slate-950/80 dark:via-slate-950/60 dark:to-slate-950/30"></div>
            <div className="hero-gradient-overlay-secondary absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(220,38,38,0.12),transparent_65%)]"></div>
          </div>
        ))}
      </div>

      {/* Hero Content Section */}
      <main
        id="hero-content-main"
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-12 py-10 sm:py-16"
      >
        <div className="max-w-3xl">
          {/* Dynamic Headline & Content changing with background pictures */}
          <div
            key={currentSlide}
            className="transition-all duration-500 ease-out animate-in fade-in slide-in-from-bottom-2"
          >
            {/* Domain Eyebrow Badge */}
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-red-500/30 bg-red-600/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-400 w-fit backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
              <span>{heroContent.heroBadgeText || t(slides[currentSlide].tagKey)}</span>
              <span className="text-slate-50">•</span>
              <span className="text-slate-50 font-normal">{heroContent.locationText || slides[currentSlide].location}</span>
            </div>

            {/* ✅ Dynamic Main Headline */}
            <h1 className="mb-4 text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight min-h-[72px] sm:min-h-[84px] md:min-h-[100px] flex items-center drop-shadow-md">
              {heroContent.title || t(slides[currentSlide].titleKey)}
            </h1>

            {/* ✅ Dynamic Sub-headline */}
            <p className="mb-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-200 dark:text-slate-200 high-contrast:text-white min-h-[48px] drop-shadow-sm">
              {heroContent.subtitle || t(slides[currentSlide].subKey)}
            </p>
          </div>

          {/* Dual High-Contrast Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              id="hero-explore-services-btn"
              onClick={(e) => handleLinkClick(e, 'services')}
              className="group flex items-center gap-2.5 rounded-lg bg-red-700 hover:bg-red-600 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-red-900/40 transition-all hover:-translate-y-0.5"
            >
              {/* ✅ Dynamic Button Text */}
              <span>{heroContent.buttonText || t('exploreServices')}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              id="hero-view-projects-btn"
              onClick={(e) => handleLinkClick(e, 'projects')}
              className="flex items-center gap-2.5 rounded-lg border border-white/25 hover:border-red-500 bg-white/10 hover:bg-white/15 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-100 hover:text-white transition-all backdrop-blur-sm"
            >
              <span>{t('viewLandmarkProjects')}</span>
            </button>
          </div>

          {/* Live Slider Caption Tag matching reference screenshot */}
          <div className="mt-8 flex items-center gap-3 text-xs text-slate-300">
            <div className="hero-caption-card inline-flex items-center gap-2.5 rounded-lg bg-black/60 border border-white/15 px-3.5 py-2 backdrop-blur-md shadow-lg">
              <Building className="h-4 w-4 text-red-500" />
              <span className="font-bold text-red-400">
                {heroContent.heroBadgeText || t(slides[currentSlide].tagKey)}:
              </span>
              <span className="hero-caption-text text-slate-200">
                {t(slides[currentSlide].titleKey)}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Hero Bottom Bar: Slide Controls & Progress */}
      <footer
        id="hero-slider-bottom-bar"
        className="relative z-20 flex w-full flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-slate-950/80 px-4 sm:px-6 lg:px-12 py-3 backdrop-blur-md"
      >
        {/* Slider Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              id="slider-prev-btn"
              onClick={handlePrevSlide}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-red-600 hover:border-red-600 transition-all"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              id="slider-autoplay-toggle"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-all"
              aria-label={isPlaying ? t('pauseAutoplay') : t('playAutoplay')}
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>

            <button
              type="button"
              id="slider-next-btn"
              onClick={handleNextSlide}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-red-600 hover:border-red-600 transition-all"
              aria-label="Next Slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Slide Numeric Indicator & Progress Indicators */}
          <div className="flex items-center gap-2 pl-2">
            <span className="text-xs font-mono font-bold text-red-500">
              0{currentSlide + 1}
            </span>
            <div className="flex items-center gap-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'w-6 bg-red-600' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <span className="text-xs font-mono text-slate-500">0{slides.length}</span>
          </div>
        </div>

        {/* Current Slide Metadata */}
        <div className="hidden sm:flex items-center gap-4 text-xs text-slate-400">
          <span className="font-semibold text-slate-300">{heroContent.locationText || slides[currentSlide].location}</span>
          <span className="text-slate-600">•</span>
          <span className="text-red-400 font-medium">{heroContent.statText || slides[currentSlide].stat}</span>
        </div>
      </footer>
    </header>
  );
};

export default NespakHero;
