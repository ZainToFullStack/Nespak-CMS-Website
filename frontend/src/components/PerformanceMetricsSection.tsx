import React from 'react';
import { Target, Clock, Users, Globe, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const PerformanceMetricsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="performance-metrics"
      aria-label="Performance Metrics"
      className="relative z-20 w-full px-4 sm:px-6 lg:px-12 pt-3 sm:pt-4 lg:pt-5 pb-0 mb-4 sm:mb-5"
    >
      {/* Outer Card matching Screenshot 1 taking full width of the screen */}
      <div className="perf-metrics-card relative w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0c1322] dark:bg-[#0c1322] p-5 sm:p-7 shadow-2xl backdrop-blur-xl transition-colors duration-300">
        {/* Top vibrant red accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.7)]"></div>

        {/* Header Row: Shield Icon + Title + Pill Badge (1973 – 2026) */}
        <div className="flex items-center justify-between pb-4 sm:pb-5 mb-4 sm:mb-5 border-b border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-red-500 flex-shrink-0" />
            <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-white">
              {t('performanceMetrics')}
            </h2>
          </div>
          <span className="perf-badge text-xs font-bold text-red-400 bg-[#320a0e] border border-red-800/60 px-3.5 py-1 rounded-full font-mono shadow-inner tracking-wide">
            {t('metricsDataRange')}
          </span>
        </div>

        {/* 2x2 Grid of Performance Metrics matching Screenshot 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {/* 1. Projects Delivered */}
          <div className="perf-metric-subcard flex flex-col justify-between rounded-2xl bg-[#141b2d] border border-white/[0.06] p-4 sm:p-5 hover:border-red-500/30 transition-all group">
            <div className="flex items-center gap-2.5 mb-3">
              <Target className="h-4 w-4 text-red-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {t('projectsCompleted')}
              </span>
            </div>
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              1,500+
            </span>
          </div>

          {/* 2. Years of Excellence */}
          <div className="perf-metric-subcard flex flex-col justify-between rounded-2xl bg-[#141b2d] border border-white/[0.06] p-4 sm:p-5 hover:border-red-500/30 transition-all group">
            <div className="flex items-center gap-2.5 mb-3">
              <Clock className="h-4 w-4 text-red-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {t('yearsOfExcellence')}
              </span>
            </div>
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              50+
            </span>
          </div>

          {/* 3. Engineering Specialists */}
          <div className="perf-metric-subcard flex flex-col justify-between rounded-2xl bg-[#141b2d] border border-white/[0.06] p-4 sm:p-5 hover:border-red-500/30 transition-all group">
            <div className="flex items-center gap-2.5 mb-3">
              <Users className="h-4 w-4 text-red-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {t('teamMembers')}
              </span>
            </div>
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              3,000+
            </span>
          </div>

          {/* 4. Countries Served */}
          <div className="perf-metric-subcard flex flex-col justify-between rounded-2xl bg-[#141b2d] border border-white/[0.06] p-4 sm:p-5 hover:border-red-500/30 transition-all group">
            <div className="flex items-center gap-2.5 mb-3">
              <Globe className="h-4 w-4 text-red-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {t('globalPresence')}
              </span>
            </div>
            <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              38+
            </span>
          </div>
        </div>

        {/* Footer Certification Banner matching Screenshot 1 */}
        <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-white/[0.07] flex items-center gap-2.5 text-xs text-slate-300">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
          <span className="perf-cert-text font-medium text-slate-300">
            {t('isoCertified')}
          </span>
        </div>
      </div>
    </section>
  );
};