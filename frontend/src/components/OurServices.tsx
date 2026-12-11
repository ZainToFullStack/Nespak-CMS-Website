import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  X,
  Compass,
  HardHat,
  Building2,
  Leaf,
  Droplets,
  Zap,
  Train,
  ShieldCheck,
  CheckCircle2,
  Layers,
  FileCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../hooks/useContent';

interface ServiceContent {
  title?: string;
  subtitle?: string;
  items?: Array<{
    id: number;
    title: string;
    description: string;
    category?: string;
    image?: string;
    tags?: string[];
    metrics?: string;
  }>;
}

interface ServiceData {
  id: number;
  titleKey: string;
  shortKey: string;
  fullKey: string;
  category: string;
  image: string;
  icon: React.ReactNode;
  tags: string[];
  metrics: string;
  contentTitle?: string;
  contentDescription?: string;
}

export const OurServices: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const [activeTab, setActiveTab] = useState<string>('all');
  const { t } = useLanguage();
  const { data: servicesContent } = useContent<ServiceContent>('services_section', { items: [] });

  const defaultServices: ServiceData[] = [
    {
      id: 1,
      titleKey: 'svcEngConsultancy',
      shortKey: 'svcEngConsultancyShort',
      fullKey: 'svcEngConsultancyFull',
      category: 'infrastructure',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop',
      icon: <Compass className="h-5 w-5" />,
      tags: ['Feasibility', 'BIM 3D', 'Seismic Review'],
      metrics: 'Over 1,200 audits completed',
    },
    {
      id: 2,
      titleKey: 'svcProjectMgmt',
      shortKey: 'svcProjectMgmtShort',
      fullKey: 'svcProjectMgmtFull',
      category: 'infrastructure',
      image: 'https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1000&auto=format&fit=crop',
      icon: <HardHat className="h-5 w-5" />,
      tags: ['Primavera P6', 'EPC Supervision', 'FIDIC QA'],
      metrics: '99.4% On-time delivery rate',
    },
    {
      id: 3,
      titleKey: 'svcTransport',
      shortKey: 'svcTransportShort',
      fullKey: 'svcTransportFull',
      category: 'infrastructure',
      image: 'https://images.unsplash.com/photo-1536099629323-44806c1ea264?q=80&w=1000&auto=format&fit=crop',
      icon: <Train className="h-5 w-5" />,
      tags: ['Motorways', 'Bridges', 'Automated Rail'],
      metrics: '10,000+ km highways surveyed',
    },
    {
      id: 4,
      titleKey: 'svcWater',
      shortKey: 'svcWaterShort',
      fullKey: 'svcWaterFull',
      category: 'energy',
      image: 'https://images.unsplash.com/photo-1538300342682-cf57afb97285?q=80&w=1000&auto=format&fit=crop',
      icon: <Droplets className="h-5 w-5" />,
      tags: ['Dams & Barrages', 'Irrigation', 'Canal Hydraulics'],
      metrics: '12M+ acre-ft storage planned',
    },
    {
      id: 5,
      titleKey: 'svcEnergy',
      shortKey: 'svcEnergyShort',
      fullKey: 'svcEnergyFull',
      category: 'energy',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop',
      icon: <Zap className="h-5 w-5" />,
      tags: ['500kV Grids', 'Hydroelectric', 'Solar Farms'],
      metrics: '8,500+ MW power engineered',
    },
    {
      id: 6,
      titleKey: 'svcUrbanPlanning',
      shortKey: 'svcUrbanPlanningShort',
      fullKey: 'svcUrbanPlanningFull',
      category: 'urban',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
      icon: <Building2 className="h-5 w-5" />,
      tags: ['Smart Cities', 'GIS Zoning', 'Transit Hubs'],
      metrics: '35+ Urban Masterplans',
    },
    {
      id: 7,
      titleKey: 'svcInnovation',
      shortKey: 'svcInnovationShort',
      fullKey: 'svcInnovationFull',
      category: 'urban',
      image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=1000&auto=format&fit=crop',
      icon: <Leaf className="h-5 w-5" />,
      tags: ['LEED Design', 'Net-Zero Carbon', 'Microgrids'],
      metrics: '40% Energy optimization',
    },
    {
      id: 8,
      titleKey: 'svcEnv',
      shortKey: 'svcEnvShort',
      fullKey: 'svcEnvFull',
      category: 'compliance',
      image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop',
      icon: <ShieldCheck className="h-5 w-5" />,
      tags: ['EIA Audits', 'World Bank Standards', 'OHS Protocols'],
      metrics: '100% Regulatory compliance',
    },
  ];

  const services: ServiceData[] = servicesContent.items?.length
    ? servicesContent.items.map((item, index) => {
        const fallback = defaultServices.find((service) => service.id === Number(item.id)) || defaultServices[index % defaultServices.length];
        return {
          ...fallback,
          id: Number(item.id) || index + 1,
          category: item.category || fallback.category,
          image: item.image || fallback.image,
          tags: Array.isArray(item.tags) ? item.tags : fallback.tags,
          metrics: item.metrics || fallback.metrics,
          contentTitle: item.title || fallback.contentTitle,
          contentDescription: item.description || fallback.contentDescription,
        };
      })
    : defaultServices;

  const serviceTitle = (service: ServiceData) => service.contentTitle || t(service.titleKey);
  const serviceDescription = (service: ServiceData) => service.contentDescription || t(service.shortKey);
  const serviceFullDescription = (service: ServiceData) => service.contentDescription || t(service.fullKey);

  const categoryLabelKeys: Record<string, string> = {
    infrastructure: 'infraTab',
    energy: 'energyTab',
    urban: 'urbanTab',
    compliance: 'complianceTab',
  };
  const categoryTabs = [
    { id: 'all', label: t('allServicesTab') },
    ...Array.from(new Set(services.map((service) => service.category))).map((id) => ({
      id,
      label: categoryLabelKeys[id] ? t(categoryLabelKeys[id]) : id,
    })),
  ];

  const filteredServices =
    activeTab === 'all'
      ? services
      : services.filter((s) => s.category === activeTab);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ✅ NEW: Lock body scroll while the modal is open
  useEffect(() => {
    if (selectedService) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [selectedService]);

  return (
    <section
      id="services"
      aria-label="Our Engineering Services"
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      {/* ✅ Top red accent bar — matching section eyebrow style */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40"></div>

      {/* Background Civil Construction & Engineering Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-15 pointer-events-none transition-opacity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/92 to-slate-950"></div>
      </div>

      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-red-600/5 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Section Header — stacked layout so all tabs fit on one line */}
        <div className="mb-6 flex flex-col gap-6">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-red-600"></div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                {t('ourServices')}
              </p>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
              {servicesContent.title || t('ourServicesTitle')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
              {servicesContent.subtitle || t('servicesSubtitle')}
            </p>
          </div>

          {/* Interactive Sector Tabs — full width, all on one row */}
          <div className="flex flex-wrap items-center gap-2">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-red-700 text-white shadow-md shadow-red-900/30'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                    {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Column Responsive Grid covering the page with zero dead space */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-900/80 backdrop-blur-md shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-900/20 cursor-pointer"
            >
              {/* Card Image with thematic gradient */}
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={serviceTitle(service)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

                {/* Service Icon Badge */}
                <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/80 border border-white/15 text-red-500 backdrop-blur-md shadow-md">
                  {service.icon}
                </div>

                {/* Numeric Index */}
                <span className="absolute top-3 right-3 text-xs font-mono font-bold text-white/50 bg-black/40 px-2 py-0.5 rounded-full border border-white/10">
                  0{service.id}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-sm font-bold uppercase tracking-wide text-white group-hover:text-red-400 transition-colors line-clamp-1 mb-2">
                  {serviceTitle(service)}
                </h3>

                <p className="text-xs leading-relaxed text-slate-400 mb-4 flex-1 line-clamp-3">
                  {serviceDescription(service)}
                </p>

                {/* Scope Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer Action & Key Metric */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-slate-500 group-hover:text-red-400 transition-colors">
                    {t('readFullDetails')}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-red-400 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal for Selected Service */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Banner */}
            <div className="service-modal-header relative h-56 w-full">
              <img
                src={selectedService.image}
                alt={serviceTitle(selectedService)}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/70 text-white hover:bg-red-600 transition-colors"
                aria-label={t('close')}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                {/* <div className="flex items-center gap-2 mb-1">
                  <span className="rounded bg-red-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {selectedService.category.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-300 font-mono">
                    {selectedService.metrics}
                  </span>
                </div> */}
                <div className="flex items-center gap-2 mb-1">
  <span className="rounded bg-red-700 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
    {selectedService.category.toUpperCase()}
  </span>
  {/* ✅ YEH UPDATE KAREIN */}
  <span className="metrics-badge text-xs font-mono">
    {selectedService.metrics}
  </span>
</div>
                <h3 className="text-xl sm:text-2xl font-bold uppercase text-white">
                  {serviceTitle(selectedService)}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="mb-4 h-1 w-14 bg-red-600 rounded-full"></div>
              <p className="text-sm leading-relaxed text-slate-300 mb-6">
                {serviceFullDescription(selectedService)}
              </p>

              {/* Technical Scope Checklist */}
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 mb-6">
                <h4 className="deliverables-heading text-xs font-bold uppercase tracking-wider text-white mb-2 flex items-center gap-2">
                  <FileCheck className="h-4 w-4 text-red-500" />
                  Key Engineering Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-red-500 flex-shrink-0" />
                    <span>Independent Peer Review & Verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-red-500 flex-shrink-0" />
                    <span>3D CAD & BIM Structural Modeling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-red-500 flex-shrink-0" />
                    <span>Hydrological & Geotechnical Probing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-red-500 flex-shrink-0" />
                    <span>FIDIC Contract Supervision & Auditing</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {/* <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-md bg-slate-800 hover:bg-slate-700 px-5 py-2 text-xs font-semibold text-white transition-colors"
                >
                  {t('close')}
                </button>
              </div> */}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurServices;
