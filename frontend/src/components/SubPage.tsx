import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Building2,
  Users,
  Globe,
  Target,
  Clock,
  ShieldCheck,
  Zap,
  Leaf,
  Droplets,
  Train,
  Compass,
  Award,
  Home,
  HardHat,
  Wrench,
  Route,
} from 'lucide-react';
import { getSubPageBySlug, type SubPage as SubPageData, type SubPageCard } from '../subPages';
import { useContent } from '../hooks/useContent';

const iconMap: Record<SubPageCard['icon'], React.ReactNode> = {
  building: <Building2 className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
  globe: <Globe className="h-5 w-5" />,
  target: <Target className="h-5 w-5" />,
  clock: <Clock className="h-5 w-5" />,
  shield: <ShieldCheck className="h-5 w-5" />,
  zap: <Zap className="h-5 w-5" />,
  leaf: <Leaf className="h-5 w-5" />,
  droplet: <Droplets className="h-5 w-5" />,
  train: <Train className="h-5 w-5" />,
  compass: <Compass className="h-5 w-5" />,
  award: <Award className="h-5 w-5" />,
  hardhat: <HardHat className="h-5 w-5" />,
  wrench: <Wrench className="h-5 w-5" />,
  road: <Route className="h-5 w-5" />,
};

/* Renders text, converting (…parens…) into red-highlighted spans. */
const renderMarked = (text: string): React.ReactNode => {
  if (!text) return text;

  // Split on (…any text…), keeping the parentheses as part of the match.
  const parts = text.split(/(\([^)]+\))/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('(') && part.endsWith(')') && part.length > 2) {
          return (
            <span key={i} className="text-red-400 font-semibold">
              {part.slice(1, -1)}
            </span>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
};

export const SubPage: React.FC = () => {
  const navigate = useNavigate();

  const { parent, child } = useParams<{ parent: string; child: string }>();
  const slug = `${parent}/${child}`;
  const contentKey = 'subpage_' + parent + '_' + child;
  const { data: dynamicPage, loading } = useContent<any>(contentKey, null);
  const page: SubPageData | undefined = dynamicPage && Object.keys(dynamicPage).length > 0
    ? dynamicPage as SubPageData
    : getSubPageBySlug(slug);

  if (!page && loading) {
    return <section className="relative w-full py-24 text-center text-slate-500">Loading...</section>;
  }

  if (!page) {
    return (
      <section className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-900 dark:bg-slate-950 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-12 py-24 text-center">
          <h1 className="text-3xl font-extrabold uppercase tracking-tight mb-3">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-400 mb-6">
            The page you're looking for doesn't exist.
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
    <section
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40" />

      <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1 text-slate-400 hover:text-red-400 transition-colors"
          >
            <Home className="h-3 w-3" />
            Home
          </button>
          <ChevronRight className="h-3 w-3 text-slate-600" />
          <button
            type="button"
            onClick={() => navigate(`/${page.parent}`)}
            className="text-slate-400 hover:text-red-400 transition-colors"
          >
            {page.parentLabel}
          </button>
          <ChevronRight className="h-3 w-3 text-slate-600" />
          <span className="text-red-500">{page.title}</span>
        </nav>

        {/* <div className="subpage-hero relative mb-10 overflow-hidden rounded-2xl border border-white/10 min-h-[420px] sm:min-h-[520px] lg:min-h-[600px]"> */}






<div className="subpage-hero relative mb-10 overflow-hidden rounded-2xl border border-white/10 min-h-[240px] sm:min-h-[300px] lg:min-h-[360px] max-w-10xl">











          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${page.heroImage}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-slate-950/50" />
          <div className="relative flex min-h-full flex-col justify-end p-6 sm:p-10 lg:p-12">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-red-600" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                {page.eyebrow}
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight max-w-3xl">
              {page.title}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {page.subtitle}
            </p>
            <div className="mt-4 h-1 w-20 bg-gradient-to-r from-red-600 to-transparent rounded-full" />
          </div>
        </div>

        <div className="max-w-4xl space-y-4 mb-12">
          {page.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-base leading-relaxed text-slate-400"
            >
              {renderMarked(para)}
            </p>
          ))}
        </div>

        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-red-600" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              Key Capabilities
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.cards.map((card, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-900/80 backdrop-blur-md p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-900/20"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-[#831719] opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-600/10 border border-red-500/20 text-red-500">
                  {iconMap[card.icon]}
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-white mb-2 group-hover:text-red-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-400">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-red-600" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              In Focus
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.gallery.map((item, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-2xl"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                  {item.src ? (
                    <>
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none" />
                    </>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-white mb-2 group-hover:text-red-400 transition-colors">
                    {item.caption}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubPage;
