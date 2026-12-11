import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useContent } from '../hooks/useContent';

// ═══════════════════════════════════════════════════════════════
//  Advanced NESPAK Services — background-image slider
//  Exact design: eyebrow + heading + 6 bullets + dots + arrows
// ═══════════════════════════════════════════════════════════════

interface ServiceSlide {
  eyebrow: string;
  title: string;
  bullets: string[];
  image: string;
}

interface AdvancedServicesContent {
  headerTitle?: string;
  headerParagraph?: string;
  slides?: ServiceSlide[];
}

const SLIDES: ServiceSlide[] = [
  {
    eyebrow: 'Advanced Specialized Services',
    title: 'Surveys & Investigations',
    bullets: [
      'Traffic Surveys',
      'Socio-economic Surveys',
      'Topographic Surveys and Mapping',
      'Geographical Information System (GIS)',
      'Contract Documents',
      'Cost Estimates and Schedules',
      'Evaluation of Tenders and Recommendations',
    ],
    image:
      'https://nespak.com.pk/img/Mainpage/services/post-construction.jpeg',
  },
  {
    eyebrow: 'Advanced Specialized Services',
    title: 'Appraisals, Pre-feasibility & Feasibility Studies',
    bullets: [
      'Measurements',
      'Contract Administration',
      'Works Supervision and Quality Control',
      'Certification of Periodic Payments to Contractors',
      'Project Management',
      'Progress Monitoring and Control',
      'Equipment Inspection and Commissioning',
    ],
    image:
      'https://nespak.com.pk/img/Mainpage/services/appraisal-pre-feasibility.jpeg',
  },
  {
    eyebrow: 'Advanced Specialized Services',
    title: 'Construction Design',
    bullets: [
      'Resident Engineer Site Supervision',
      'Quality Assurance and Material Testing',
      'FIDIC Contract Administration',
      'Progress Monitoring and Primavera P6 Scheduling',
      'Contractor Performance Oversight',
      'Safety, Health, and Environmental Compliance',
      'Commissioning and Handover Support',
    ],
    image:
      'https://nespak.com.pk/img/Mainpage/services/design.jpeg',
  },
  {
    eyebrow: 'Advanced Specialized Services',
    title: 'Project Management',
    bullets: [
      'Project Planning and Scheduling',
      'Cost Control and Budget Management',
      'Procurement and Contract Management',
      'Risk Assessment and Mitigation',
      'Stakeholder Coordination and Reporting',
      'Monitoring, Evaluation, and Audits',
      'Post-Completion Performance Review',
    ],
    image:
      'https://nespak.com.pk/img/Mainpage/services/tender-and-contract.jpeg',
  },
  {
    eyebrow: 'Advanced Specialized Services',
    title: 'Construction Supervision & Contract Management',
    bullets: [
      'Measurements',
      'Contract Admininstration',
      'Drone-Based Topographic Surveys',
      'AI-Assisted Hydrology Monitoring',
      'BIM 4D / 5D Construction Scheduling',
      'Enterprise CAD & BIM Workstations',
      'Cybersecurity and Cloud Collaboration',
    ],
    image:
      'https://nespak.com.pk/img/ProjectGallery/Full/Mangla%20Dam%20Raising%20Project.jpg',
  },
  {
    eyebrow: 'Advanced Specialized Services',
    title: ' Dams and Barrages Services',
    bullets: [
      'Asset Valuation',
      'Development of Building',
      'Drone-Based Topographic Surveys',
      'Disaster Risk Reduction and Management',
      'Inspection of Dams and Barrages',
      'Enterprised Workstations',
      'Public-Private Partnership and BOT Projects',
    ],
    image:
      'https://nespak.com.pk/img/Mainpage/services/specialized-services.jpeg',
  },
];

export const AdvancedNespakServices: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { data: content } = useContent<AdvancedServicesContent>('advanced_services_section', {
    headerTitle: 'Engineering Excellence Across Every Discipline',
    headerParagraph: 'NESPAK delivers a comprehensive portfolio of advanced specialized services — from surveys and feasibility studies to construction supervision, project management, digital engineering, and dam safety — backed by over five decades of engineering leadership across Pakistan and beyond.',
    slides: SLIDES,
  });
  const slides = content.slides?.length ? content.slides : SLIDES;
  const currentIndex = activeIndex % slides.length;

  const goPrev = () => {
    setActiveIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((i) => (i + 1) % slides.length);
  };

  const slide = slides[currentIndex];

  return (
    <section
      aria-label="Advanced NESPAK Services"
      className="adv-services-section relative w-full py-8 sm:py-10 lg:py-12 overflow-hidden transition-colors duration-300"
    >

       <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/10 to-transparent dark:via-red-500/90"></div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">

        {/* ═══════════ NEW: Top heading block ═══════════ */}
        <div className="adv-services-header mb-8 sm:mb-10 lg:mb-12 max-w-4xl">
          {/* Red accent line */}
          <div className="adv-services-header-accent mb-5" />

          {/* Eyebrow */}
          
          {/* <p className="adv-services-header-eyebrow text-[11px] font-bold uppercase tracking-[0.25em] mb-4">
            Advanced Specialized Services of NESPAK
          </p> */}

          {/* Heading */}
          <h2 className="adv-services-header-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-5">
            {content.headerTitle || 'Engineering Excellence Across Every Discipline'}
          </h2>

          {/* Paragraph */}
          <p className="adv-services-header-paragraph text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl">
            {content.headerParagraph || 'NESPAK delivers advanced specialized services from surveys and feasibility studies through construction supervision, project management, digital engineering, and dam safety, backed by five decades of engineering leadership across Pakistan and beyond.'}
          </p>
        </div>

        <div className="adv-services-slide relative w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          {/* Background image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />

          {/* Content */}
          <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-14 sm:py-16 lg:py-20 min-h-[420px] sm:min-h-[460px] lg:min-h-[500px] flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <div className="h-[2px] w-6 bg-red-600" />
              <p className="adv-services-eyebrow text-[11px] font-bold uppercase tracking-[0.25em] text-red-500">
                {slide.eyebrow}
              </p>
            </div>

            {/* Big title */}
            <h2 className="adv-services-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight max-w-3xl mb-8">
              {slide.title}
            </h2>

            {/* 2-column bullets */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 max-w-3xl">
              {slide.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed"
                >
                  <span className="adv-services-bullet-dot mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-red-500" />
                  <span className="adv-services-bullet-text">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom controls bar */}
          <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8">
            {/* Dots indicator */}
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-8 bg-white'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvancedNespakServices;
