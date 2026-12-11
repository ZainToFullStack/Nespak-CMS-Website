import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  X,
  MapPin,
  Filter,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight,
  Activity,
  Zap,
  Users,
  Droplet
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../hooks/useContent';

interface ProjectSectionContent {
  title?: string;
  subtitle?: string;
  items?: Array<{
    id: number;
    name: string;
    location: string;
    year: string;
    description?: string;
    category?: string;
    image?: string;
    metric?: string;
  }>;
  metrics?: Array<{ id: number; value: string; label: string }>;
}

interface Project {
  id: number;
  titleKey: string;
  shortKey: string;
  fullKey: string;
  category: string;
  location: string;
  year: string;
  image: string;
  metric: string;
  contentName?: string;
  contentDescription?: string;
}

export const OurProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const { t } = useLanguage();
  const { data: projectsContent } = useContent<ProjectSectionContent>('projects_section', { items: [] });

  // ✅ NEW: ref to the section so we can keep scroll position on pagination
  const sectionRef = useRef<HTMLElement | null>(null);

  const defaultProjects: Project[] = [
    {
      id: 1,
      titleKey: 'projKarachiCoastal',
      shortKey: 'projKarachiCoastalShort',
      fullKey: 'projKarachiCoastalFull',
      category: 'Infrastructure',
      location: 'Karachi, Sindh',
      year: '2022',
      image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Makran_Coastal_Highway%2C_Balochistan.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
      metric: '45 km 6-Lane Marine Link',
    },
    {
      id: 2,
      titleKey: 'projSolarPark',
      shortKey: 'projSolarParkShort',
      fullKey: 'projSolarParkFull',
      category: 'Energy',
      location: 'Bahawalpur, Punjab',
      year: '2021',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop',
      metric: '1,000 MW Photovoltaic',
    },
    {
      id: 3,
      titleKey: 'projLahoreMetro',
      shortKey: 'projLahoreMetroShort',
      fullKey: 'projLahoreMetroFull',
      category: 'Urban',
      location: 'Lahore, Punjab',
      year: '2020',
      image: 'https://i.tribune.com.pk/media/images/16022-metrobus-1360495244/16022-metrobus-1360495244.jpg',
      metric: '250,000 Daily Commuters',
    },
    {
      id: 4,
      titleKey: 'projDiamerBhasha',
      shortKey: 'projDiamerBhashaShort',
      fullKey: 'projDiamerBhashaFull',
      category: 'Water',
      location: 'Indus River, Gilgit',
      year: 'Ongoing',
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1000&auto=format&fit=crop',
      metric: '4,500 MW Hydropower',
    },
    {
      id: 5,
      titleKey: 'projOrangeLine',
      shortKey: 'projOrangeLineShort',
      fullKey: 'projOrangeLineFull',
      category: 'Urban',
      location: 'Lahore, Punjab',
      year: '2020',
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Lahore_Subway_Train.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
      metric: '27.1 km Automated Metro',
    },
    {
      id: 6,
      titleKey: 'projSahiwalPower',
      shortKey: 'projSahiwalPowerShort',
      fullKey: 'projSahiwalPowerFull',
      category: 'Energy',
      location: 'Sahiwal, Punjab',
      year: '2019',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
      metric: '1,320 MW Supercritical',
    },
    {
      id: 7,
      titleKey: 'projKachhiCanal',
      shortKey: 'projKachhiCanalShort',
      fullKey: 'projKachhiCanalFull',
      category: 'Water',
      location: 'Dera Bugti, Balochistan',
      year: '2023',
      image: 'https://www.ndcpak.com/images/products/dbfbc2a501f9f70b0dfb48af47d45f571.png',
      metric: '713,000 Acres Irrigated',
    },
    {
      id: 8,
      titleKey: 'projPeshawarBRT',
      shortKey: 'projPeshawarBRTShort',
      fullKey: 'projPeshawarBRTFull',
      category: 'Urban',
      location: 'Peshawar, KP',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1000&auto=format&fit=crop',
      metric: '300,000 Daily Passengers',
    },
    {
      id: 9,
      titleKey: 'projGwadarPort',
      shortKey: 'projGwadarPortShort',
      fullKey: 'projGwadarPortFull',
      category: 'Infrastructure',
      location: 'Gwadar, Balochistan',
      year: '2021',
      image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1000&auto=format&fit=crop',
      metric: 'Deep-Sea Terminal & CPEC Hub',
    },
  ];

  const projects: Project[] = projectsContent.items?.length
    ? projectsContent.items.map((item, index) => {
        const fallback = defaultProjects.find((project) => project.id === Number(item.id)) || defaultProjects[index % defaultProjects.length];
        return {
          ...fallback,
          id: Number(item.id) || index + 1,
          contentName: item.name || fallback.contentName,
          location: item.location || fallback.location,
          year: item.year || fallback.year,
          category: item.category || fallback.category,
          image: item.image || fallback.image,
          metric: item.metric || fallback.metric,
          contentDescription: item.description || fallback.contentDescription,
        };
      })
    : defaultProjects;

  const categoryLabelKeys: Record<string, string> = {
    Infrastructure: 'infrastructure',
    Energy: 'energy',
    Urban: 'urban',
    Water: 'water',
  };
  const projectCategoryLabel = (category: string) => {
    const labelKey = categoryLabelKeys[category];
    return labelKey ? t(labelKey) : category;
  };
  const filters = [
    { key: 'All', label: t('all') },
    ...Array.from(new Set(projects.map((project) => project.category))).map((key) => ({
      key,
      label: projectCategoryLabel(key),
    })),
  ];
  const defaultImpactMetrics = [
    { id: 1, value: '5,820 MW', label: 'Clean Power Capacity' },
    { id: 2, value: '850,000+', label: 'Daily Transit Commuters' },
    { id: 3, value: '8.1 MAF', label: 'Storage Reservoirs' },
    { id: 4, value: 'US $352B', label: 'Active Portfolio Value' },
  ];
  const impactMetrics = projectsContent.metrics?.length ? projectsContent.metrics : defaultImpactMetrics;
  const impactMetricIcons = [Zap, Users, Droplet, Activity];

  const projectTitle = (project: Project) => project.contentName || t(project.titleKey);
  const projectDescription = (project: Project, full = false) =>
    project.contentDescription || t(full ? project.fullKey : project.shortKey);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ✅ Lock body scroll while the modal is open
  useEffect(() => {
    if (selectedProject) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [selectedProject]);

  // ✅ NEW: Pagination handler — keeps scroll anchored to the top of this section
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Wait a tick for React to render the new page of cards, then scroll
    requestAnimationFrame(() => {
      if (sectionRef.current) {
        const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: 'auto' });
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Landmark Projects"
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-0 bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      {/* Top red accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40"></div>

      {/* Engineering Background Image with Themed Gradients */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-20 pointer-events-none transition-opacity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900 dark:from-slate-950 dark:via-slate-950/92 dark:to-slate-950"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Section Header — stacked layout so all filter pills fit on one row */}
        <div className="mb-6 flex flex-col gap-6">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-red-600"></div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                {t('ourPortfolio')}
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
              {projectsContent.title || t('ourProjectsTitle')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
              {projectsContent.subtitle || t('projectsSubtitle')}
            </p>
          </div>

          {/* Filter Pills — full width, all on one row */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === f.key
                    ? 'bg-red-700 text-white shadow-md shadow-red-900/30 ring-1 ring-red-500'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Sector Impact Metric Bar */}
        <div className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-950/80 border border-white/10 backdrop-blur-md">
          {impactMetrics.map((metric, index) => {
            const Icon = impactMetricIcons[index % impactMetricIcons.length];
            const iconColors = ['text-amber-400', 'text-red-500', 'text-cyan-400', 'text-emerald-400'];
            return (
              <div key={metric.id ?? index} className={`flex items-center gap-3 p-2 ${index % 2 ? 'md:border-l border-white/5' : ''}`}>
                <Icon className={`h-5 w-5 flex-shrink-0 ${iconColors[index % iconColors.length]}`} />
                <div>
                  <p className="text-base font-black text-white">{metric.value}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider">{metric.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Column Responsive Grid covering full viewport space */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-900/80 backdrop-blur-md shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-900/20 cursor-pointer"
            >
              {/* Image & Badges */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={projectTitle(project)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>

                <div className="absolute top-3 left-3 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-400 backdrop-blur-md border border-white/10">
                  {projectCategoryLabel(project.category)}
                </div>

                <div className="absolute top-3 right-3 rounded-full bg-red-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                  {project.year}
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold uppercase tracking-wide text-white group-hover:text-red-400 transition-colors line-clamp-1 mb-1.5">
                  {projectTitle(project)}
                </h3>

                <div className="mb-3 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-red-500" />
                  <span>{project.location}</span>
                </div>

                <p className="text-xs leading-relaxed text-slate-400 mb-4 flex-1 line-clamp-3">
                  {projectDescription(project)}
                </p>

                {/* Technical Footnote & Action */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono text-slate-400">
                    {project.metric}
                  </span>
                  <div className="flex items-center gap-1 font-semibold text-slate-400 group-hover:text-red-400 transition-colors">
                    <span>{t('viewProject')}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state safeguard */}
        {currentProjects.length === 0 && (
          <div className="py-16 text-center text-slate-400">
            <p>{t('noProjects')}</p>
          </div>
        )}

        {/* Pagination bar */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4 pt-6 border-t border-white/10">
            <button
              type="button"
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                currentPage === 1
                  ? 'border-white/5 text-white/20 cursor-not-allowed'
                  : 'border-white/20 text-white hover:bg-white/10 hover:border-red-500'
              }`}
              aria-label="Previous Page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="text-xs font-mono text-slate-300">
              0{currentPage} / 0{totalPages}
            </span>

            <button
              type="button"
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                currentPage === totalPages
                  ? 'border-white/5 text-white/20 cursor-not-allowed'
                  : 'border-white/20 text-white hover:bg-white/10 hover:border-red-500'
              }`}
              aria-label="Next Page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Project Technical Specification Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div className="project-modal-header relative h-64 w-full flex-shrink-0">
              <img
                src={selectedProject.image}
                alt={projectTitle(selectedProject)}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white hover:bg-red-600 transition-colors"
                aria-label={t('close')}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="rounded-full bg-red-700 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {projectCategoryLabel(selectedProject.category)}
                  </span>
                  <span className="rounded-full bg-white/10 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {selectedProject.year}
                  </span>
                  <span className="text-xs text-slate-300 font-mono hidden sm:inline">
                    {selectedProject.metric}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold uppercase text-white">
                  {projectTitle(selectedProject)}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-red-500" />
                <span>{selectedProject.location}</span>
              </div>

              <div className="mb-4 h-1 w-14 bg-red-600 rounded-full"></div>

              <p className="text-sm leading-relaxed text-slate-300 mb-6">
                {projectDescription(selectedProject, true)}
              </p>

              {/* Technical Specifications Bento Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 mb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                    Lead Consultant
                  </span>
                  <span className="text-xs font-semibold text-white">
                    NESPAK Directorate
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                    Engineering Standards
                  </span>
                  <span className="text-xs font-semibold text-white">
                    FIDIC / AASHTO Compliant
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                    Impact Scope
                  </span>
                  <span className="text-xs font-semibold text-red-400">
                    {selectedProject.metric}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurProjects;
