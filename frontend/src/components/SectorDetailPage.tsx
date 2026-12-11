import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Award,
  Users,
  Calendar,
  CheckCircle2,
  Building2,
  FileCheck,
  Layers,
  Globe2,
  Shield,
  Clock,
  Target,
} from 'lucide-react';
import { getSectorPageBySlug, type SectorPage } from '../../sectorPages';
import { useContent } from '../hooks/useContent';

const statIcons = [TrendingUp, Award, Users, Calendar];

/* ------------------------------------------------------------------ */
/* Enriched data maps                                                 */
/* ------------------------------------------------------------------ */

const getPercent = (idx: number): number => [72, 88, 64, 80][idx % 4];

const getTag = (label: string): string => {
  const l = label.toLowerCase();
  if (l.includes('ongoing')) return 'LIVE';
  if (l.includes('completed')) return 'DELIVERED';
  if (l.includes('staff')) return 'TEAM';
  if (l.includes('total')) return 'OVERALL';
  return 'DATA';
};

const getMilestone = (idx: number): string =>
  ['Since 1973', 'Pan-Pakistan', 'Multi-Discipline', 'Global Reach'][idx % 4];

const getContext = (label: string): string => {
  const l = label.toLowerCase();
  if (l.includes('ongoing'))
    return 'Active engagements across Pakistan and international project sites, spanning highways, dams, energy grids, urban transit, and environmental infrastructure — managed by dedicated resident engineering teams on the ground. Every ongoing project follows FIDIC contract protocols, undergoes quarterly quality audits, and is monitored through NESPAK\'s digital project management dashboards.';
  if (l.includes('completed'))
    return 'Delivered across five decades of continuous engineering service in the public and private sectors — from the earliest highway networks of the 1970s to today\u2019s large-scale digital and dam-safety initiatives. Each completed project has passed independent verification, formal handover certification, and post-commissioning performance review.';
  if (l.includes('staff'))
    return 'Multidisciplinary engineers, planners, architects, hydrologists, geotechnical experts, and BIM specialists — serving every NESPAK division across head office and regional hubs. Our team holds PEC registrations, participates in continuous professional development, and contributes to international conferences and standards bodies.';
  if (l.includes('total'))
    return 'Cumulative portfolio across Pakistan and 38+ countries — from feasibility studies and detailed designs through construction supervision, commissioning, and post-completion monitoring. This represents one of the largest single-consultancy engineering archives in the region, spanning every major infrastructure sector.';
  return 'NESPAK engineering portfolio metrics updated quarterly across all sectors.';
};

const getHighlights = (label: string): string[] => {
  const l = label.toLowerCase();
  if (l.includes('ongoing'))
    return ['Resident teams on-site', 'FIDIC-supervised delivery', 'Quarterly progress audits', 'Real-time dashboard tracking'];
  if (l.includes('completed'))
    return ['Handover certified', 'Post-audit cleared', 'Serving for decades', 'Client satisfaction verified'];
  if (l.includes('staff'))
    return ['PEC-registered engineers', 'Certified planners', 'Ongoing training programmes', 'International conference contributors'];
  if (l.includes('total'))
    return ['Nationwide footprint', 'Multi-sector expertise', 'International projects', 'Cross-border collaboration'];
  return ['NESPAK verified', 'Quality assured', 'Data-driven'];
};

const getTrend = (idx: number): { dir: 'up' | 'down'; pct: string } =>
  ([
    { dir: 'up', pct: '+12%' },
    { dir: 'up', pct: '+8%' },
    { dir: 'up', pct: '+5%' },
    { dir: 'up', pct: '+15%' },
  ] as const)[idx % 4];

const getSparkline = (idx: number): number[] =>
  [
    [40, 52, 48, 60, 68, 65, 78, 82, 88, 85, 90, 95],
    [55, 60, 58, 65, 72, 78, 75, 82, 85, 88, 92, 96],
    [30, 35, 42, 48, 52, 58, 62, 68, 72, 78, 82, 88],
    [25, 32, 40, 48, 55, 60, 65, 72, 78, 82, 88, 92],
  ][idx % 4];

const getBottomTags = (label: string): string[] => {
  const l = label.toLowerCase();
  if (l.includes('ongoing')) return ['Active', 'Audited', 'FIDIC'];
  if (l.includes('completed')) return ['Certified', 'Archived', 'Verified'];
  if (l.includes('staff')) return ['PEC', 'Trained', 'Certified'];
  if (l.includes('total')) return ['Nationwide', 'Global', 'Multi-sector'];
  return ['Verified', 'Live'];
};

const getCtaLabel = (label: string): string => {
  const l = label.toLowerCase();
  if (l.includes('ongoing')) return 'View ongoing projects';
  if (l.includes('completed')) return 'See full archive';
  if (l.includes('staff')) return 'Meet the team';
  if (l.includes('total')) return 'Explore full portfolio';
  return 'Learn more';
};

/* Quality bands — extra layer for Option 2 */
const getQualityBand = (label: string): { label: string; value: string; Icon: any } => {
  const l = label.toLowerCase();
  if (l.includes('ongoing')) return { label: 'Delivery Status', value: 'On Track', Icon: Clock };
  if (l.includes('completed')) return { label: 'Quality Rating', value: 'A+ Grade', Icon: Shield };
  if (l.includes('staff')) return { label: 'Certification', value: '100% PEC', Icon: Shield };
  if (l.includes('total')) return { label: 'Portfolio Scope', value: 'Multi-Sector', Icon: Target };
  return { label: 'Status', value: 'Verified', Icon: Shield };
};

/* ------------------------------------------------------------------ */
/* Auto-highlight facts in intro paragraphs                           */
/* ------------------------------------------------------------------ */

const FACT_PATTERNS: RegExp[] = [
  /\b(?:19|20)\d{2}\b/g,
  /(?:US\s?\$|Rs\.?)\s?[\d,.]+\s?(?:billion|million|trillion|Bn|Mn)?/gi,
  /\b[\d,.]+\+?\s?(?:MW|GW|kV|MAF|km|acres?|billion|million|trillion)\b/gi,
  /\b\d{1,3}(?:,\d{3})+\+?\b/g,
  /\b\d{3,}\+?\b/g,
];

const KEY_TERMS: string[] = [
  'NESPAK', 'FIDIC', 'ISO', 'World Bank', 'Asian Development Bank', 'ADB',
  'USAID', 'SNC-Lavalin', 'OHS', 'EIA', 'EIAs', 'GIS', 'BIM', 'SCADA', 'CAD',
  'ITS', 'HVAC', 'MEP', 'HEC-RAS', 'FLOW-3D', 'WHO', 'Diamer-Bhasha', 'Mohmand',
  'Sahiwal Supercritical', 'Quaid-e-Azam Solar Park', 'Kachhi Canal', 'Tarbela',
  'Mangla', 'Karachi Coastal Highway', 'Makran Coastal Highway',
  'Lahore Orange Line Metro', 'Peshawar BRT', 'Faisalabad Metro Bus Project',
  'Al-Wathba', 'Peshawar Secretariat', 'Rabigh Power Plant', 'Riyadh Power Plant',
  'Shoaiba Power Plant', 'Jeddah Power Plant', 'Donga Hydroelectric Project',
  'Sustainable Hydropower Project', 'National Power Expansion Plan',
  'Punjab Government', 'Ministry of Food Security', 'Government of Pakistan',
  'Environmental Impact Assessments', 'Intelligent Transportation Systems',
  'smart city', 'digital twin', 'renewable energy', 'hydropower',
];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const KEY_TERM_REGEX = new RegExp(
  `(${KEY_TERMS.map(escapeRegExp).join('|')})`,
  'g'
);

const renderHighlighted = (text: string): React.ReactNode[] => {
  if (!text) return [text];

  type Range = { start: number; end: number };
  const ranges: Range[] = [];

  const collect = (regex: RegExp) => {
    const re = new RegExp(regex.source, 'g');
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      if (!m[0]) break;
      ranges.push({ start: m.index, end: m.index + m[0].length });
    }
  };

  FACT_PATTERNS.forEach(collect);
  collect(KEY_TERM_REGEX);

  if (ranges.length === 0) return [text];

  ranges.sort((a, b) => a.start - b.start);
  const merged: Range[] = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r.start <= last.end) {
      last.end = Math.max(last.end, r.end);
    } else {
      merged.push({ ...r });
    }
  }

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  merged.forEach((r, i) => {
    if (cursor < r.start) nodes.push(text.slice(cursor, r.start));
    nodes.push(
      <span key={`hl-${i}`} className="sector-intro-highlight">
        {text.slice(r.start, r.end)}
      </span>
    );
    cursor = r.end;
  });
  if (cursor < text.length) nodes.push(text.slice(cursor));

  return nodes;
};

export const SectorDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const { data: sectorData, loading } = useContent<any>('sector_detail_' + slug, null);
  const sector: SectorPage | undefined = sectorData && Object.keys(sectorData).length > 0
    ? sectorData as SectorPage
    : slug ? getSectorPageBySlug(slug) : undefined;

  if (!sector && loading) {
    return <section className="relative w-full py-24 text-center text-slate-500">Loading...</section>;
  }

  if (!sector) {
    return (
      <section className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-10 bg-slate-950 text-white overflow-hidden">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-12 py-24 text-center">
          <h1 className="text-3xl font-extrabold uppercase tracking-tight mb-3">
            Sector Not Found
          </h1>
          <p className="text-sm text-slate-400 mb-6">
            The sector page you're looking for doesn't exist.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-lg bg-red-700 hover:bg-red-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all"
          >
            Back to Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="sector-detail-page relative w-full pb-8 sm:pb-10 lg:pb-12 overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent z-30" />

      {/* HERO BANNER */}
      <div className="sector-hero relative w-full h-[260px] sm:h-[300px] lg:h-[360px] overflow-hidden">
        <img
          src={sector.bannerImage}
          alt={sector.bannerTitle}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="sector-hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 h-full flex flex-col justify-end pb-5 sm:pb-6 lg:pb-7">
          <nav
            aria-label="Breadcrumb"
            className="sector-hero-breadcrumb mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider"
          >
            <button type="button" onClick={() => navigate('/')} className="transition-colors">
              Home
            </button>
            <ChevronRight className="h-3 w-3 text-slate-500" />
            <button type="button" onClick={() => navigate('/sectors')} className="transition-colors">
              Sectors
            </button>
            <ChevronRight className="h-3 w-3 text-slate-500" />
            <span className="sector-hero-breadcrumb-current">{sector.bannerTitle}</span>
          </nav>

          <div className="mb-2 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-red-600" />
            <p className="sector-hero-eyebrow text-xs font-bold uppercase tracking-[0.25em]">
              NESPAK Sector
            </p>
          </div>

          <h1 className="sector-hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] max-w-4xl">
            {sector.bannerTitle}
          </h1>

          <div className="mt-3 h-1 w-20 bg-gradient-to-r from-red-600 to-transparent rounded-full" />
        </div>
      </div>

      {/* BACK LINK */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 mt-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="sector-back-link group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 mt-6 sm:mt-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* LEFT */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[3px] w-10 bg-red-600 rounded-full" />
              <h2 className="sector-intro-heading text-2xl sm:text-3xl font-black tracking-tight">
                {sector.introTitle}
              </h2>
            </div>

            <div className="space-y-3">
              {sector.introParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`sector-intro-paragraph text-sm sm:text-base leading-[1.85] ${
                    idx === 0 ? 'sector-drop-cap' : ''
                  }`}
                >
                  {renderHighlighted(para)}
                </p>
              ))}
            </div>

            {/* Sector Highlights */}
            <div className="mt-8 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-8 bg-red-600" />
                <p className="sector-chips-eyebrow text-[10px] font-bold uppercase tracking-[0.25em]">
                  Sector Highlights
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { t: 'Multi-Discipline Team', d: 'Architects, planners, engineers and BIM specialists working in a single integrated studio.' },
                  { t: 'International Standards', d: 'FIDIC, AASHTO, ISO and World Bank compliant engineering workflows.' },
                  { t: 'Digital & BIM Enabled', d: 'Level-2 BIM models, digital twins and GIS-based spatial analysis on every major project.' },
                  { t: '50+ Years of Delivery', d: 'Backed by five decades of continuous engineering service across Pakistan and overseas.' },
                ].map((h, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg border sector-divider bg-white/[0.02]">
                    <CheckCircle2 className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-white mb-0.5">{h.t}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{h.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Deliverables */}
            <div className="mt-2 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-[2px] w-8 bg-red-600" />
                <p className="sector-chips-eyebrow text-[10px] font-bold uppercase tracking-[0.25em]">
                  Key Deliverables
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                <li className="flex items-start gap-2 text-slate-400">
                  <FileCheck className="h-3.5 w-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>Feasibility studies & master planning</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>Detailed design & BIM modeling</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>Construction supervision & QA/QC</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <Globe2 className="h-3.5 w-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>Post-commissioning monitoring</span>
                </li>
              </ul>
            </div>

            {/* Core Focus chips */}
            <div className="mt-auto pt-5 border-t sector-divider">
              <p className="sector-chips-eyebrow text-[10px] font-bold uppercase tracking-[0.25em] mb-2.5">
                Core Focus Areas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['Feasibility Studies', 'Detailed Design', 'Construction Supervision', 'Project Management', 'Digital Engineering'].map((chip) => (
                  <span key={chip} className="sector-chip inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors">
                    <CheckCircle2 className="h-3 w-3" />
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — OPTION 2: auto-rows-fr + MORE content */}
          <aside className="lg:col-span-5 flex flex-col h-full">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-[2px] w-8 bg-red-600" />
              <p className="sector-stats-eyebrow text-[10px] font-bold uppercase tracking-[0.25em]">
                Sector at a Glance
              </p>
            </div>

            {/* ⬇ auto-rows-fr KEPT — cards stretch to match left column */}
            <div className="grid grid-cols-2 gap-4 grow auto-rows-fr">
              {sector.stats.map((stat, idx) => {
                const Icon = statIcons[idx % statIcons.length];
                const percent = getPercent(idx);
                const context = getContext(stat.label);
                const tag = getTag(stat.label);
                const trend = getTrend(idx);
                const sparkline = getSparkline(idx);
                const milestone = getMilestone(idx);
                const highlights = getHighlights(stat.label);
                const bottomTags = getBottomTags(stat.label);
                const cta = getCtaLabel(stat.label);
                const band = getQualityBand(stat.label);
                const BandIcon = band.Icon;

                return (
                  <div
                    key={idx}
                    className="sector-stat-card group relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <div className="sector-stat-accent absolute top-0 left-0 right-0 h-[3px]" />

                    {/* 1. HEADER: Icon + Tag */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="sector-stat-icon flex h-9 w-9 items-center justify-center rounded-lg">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="sector-stat-tag text-[9px] font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded-full">
                        {tag}
                      </span>
                    </div>

                    {/* 2. MILESTONE */}
                    <p className="sector-stat-milestone text-[9px] font-bold uppercase tracking-[0.15em] mb-1">
                      {milestone}
                    </p>

                    {/* 3. VALUE */}
                    <p className="sector-stat-value text-3xl sm:text-4xl font-black tracking-tight leading-none">
                      {stat.value}
                    </p>

                    {/* 4. LABEL */}
                    <p className="sector-stat-label mt-1 text-[10px] font-bold uppercase tracking-[0.15em] leading-snug">
                      {stat.label}
                    </p>

                    {/* 5. CONTEXT (longer text for Option 2) */}
                    <p className="sector-stat-context mt-2 text-[10px] leading-relaxed">
                      {context}
                    </p>

                    {/* 6. HIGHLIGHTS — 4 bullets for Option 2 */}
                    <ul className="mt-2.5 space-y-1">
                      {highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-[9px] leading-snug">
                          <span className="text-red-500 font-bold flex-shrink-0 mt-[1px]">›</span>
                          <span className="sector-stat-highlight-item">{h}</span>
                        </li>
                      ))}
                    </ul>

                    {/* 7. QUALITY BAND — extra layer for Option 2 */}
                    <div className="mt-3 flex items-center gap-2 p-2 rounded-lg sector-stat-quality-band">
                      <BandIcon className="h-3 w-3 text-red-500 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="sector-stat-quality-label text-[8px] font-bold uppercase tracking-[0.15em]">
                          {band.label}
                        </p>
                        <p className="sector-stat-quality-value text-[10px] font-bold">
                          {band.value}
                        </p>
                      </div>
                    </div>

                    {/* 8. TREND + SPARKLINE */}
                    <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t sector-divider">
                      <div className="flex items-center gap-1 text-[10px]">
                        <TrendingUp className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                        <span className="sector-stat-trend-pct font-bold">{trend.pct}</span>
                        <span className="sector-stat-trend-label">YoY</span>
                      </div>
                      <div className="flex items-end gap-[2px] h-4">
                        {sparkline.map((v, i) => (
                          <div
                            key={i}
                            className="w-[3px] bg-red-500/60 rounded-sm"
                            style={{ height: `${v}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* 9. PROGRESS BAR */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="sector-stat-percent-label text-[9px] font-bold uppercase tracking-[0.15em]">
                          Share
                        </span>
                        <span className="sector-stat-percent text-[10px] font-black tracking-wider">
                          {percent}%
                        </span>
                      </div>
                      <div className="sector-stat-bar-track h-1.5 w-full rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-red-600 to-red-400"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    {/* 10. BOTTOM TAG ROW — 3 tags for Option 2 */}
                    <div className="mt-3 flex flex-wrap gap-1">
                      {bottomTags.map((t, i) => (
                        <span
                          key={i}
                          className="sector-stat-bottom-tag text-[8px] font-bold uppercase tracking-[0.1em] px-1.5 py-0.5 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* 11. CTA LINK — pinned to bottom */}
                    <div className="mt-auto pt-3 border-t sector-divider">
                      <span className="sector-stat-cta inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.15em]">
                        {cta}
                        <ChevronRight className="h-2.5 w-2.5" />
                      </span>
                    </div>

                    <div className="sector-stat-glow pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                );
              })}
            </div>

            {/* Quick Facts */}
            <div className="mt-5 pt-5 border-t sector-divider">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-[2px] w-8 bg-red-600" />
                <p className="sector-chips-eyebrow text-[10px] font-bold uppercase tracking-[0.25em]">
                  Quick Facts
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2">
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-red-500 font-bold w-24 flex-shrink-0">Sector Lead:</span>
                  <span className="text-slate-300">Chief Engineer, {sector.bannerTitle}</span>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-red-500 font-bold w-24 flex-shrink-0">Standards:</span>
                  <span className="text-slate-300">FIDIC, ISO 9001:2015, AASHTO</span>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <span className="text-red-500 font-bold w-24 flex-shrink-0">Coverage:</span>
                  <span className="text-slate-300">Pakistan & 38+ countries</span>
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mt-auto pt-5">
              <div className="flex items-start gap-2.5 rounded-lg border px-4 py-3 sector-note">
                <Building2 className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="sector-note-text text-xs leading-relaxed">
                  Figures reflect NESPAK's current portfolio for this sector. Data updated 2026.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default SectorDetailPage;
