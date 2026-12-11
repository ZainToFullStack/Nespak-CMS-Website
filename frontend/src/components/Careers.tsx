import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Briefcase,
  MapPin,
  Clock,
  Award,
  ChevronRight,
  Search,
  Filter,
  CheckCircle2,
  FileText,
  User,
  Mail,
  Phone,
  Building,
  Upload,
  ArrowRight,
  ShieldCheck,
  Calendar,
  AlertCircle,
  X,
  Send,
  Download
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../hooks/useContent';
import { nespakLocations } from '../data/nespakLocations';

interface CareersContent {
  title?: string;
  subtitle?: string;
  bannerText?: string;
  pecBadge?: string;
  pecSub?: string;
  meritBadge?: string;
  meritSub?: string;
  portalText?: string;
  successTitle?: string;
  successDesc?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  category: 'Experienced' | 'Graduate' | 'Internship' | 'Fellowship' | 'Mid-Level' | 'High-Level';
  division: string;
  location: string;
  experience: string;
  qualification: string;
  pecRequired: boolean;
  deadline: string;
  address?: string;
  mapUrl?: string;
  featured?: boolean;
  skills: string[];
  description: string;
  keyResponsibilities: string[];
}

const formatJobDeadline = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
};

const removeExpiredJobs = (jobs: JobOpening[]) => jobs.filter((job) => {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(job.deadline);
  const deadline = new Date(dateOnly ? `${job.deadline}T23:59:59.999Z` : job.deadline).getTime();
  return Number.isFinite(deadline) && deadline >= Date.now();
});

const pakistanInstitutions = [
  'Abbottabad University of Science and Technology', 'Abasyn University', 'Air University', 'Alhamd Islamic University', 'Allama Iqbal Open University',
  'Bahria University', 'Bacha Khan University', 'Balochistan University of Engineering and Technology', 'Balochistan University of Information Technology, Engineering and Management Sciences (BUITEMS)',
  'Beaconhouse National University', 'Cecos University', 'COMSATS University Islamabad', 'Capital University of Science and Technology', 'City University of Science and Information Technology',
  'Dawood University of Engineering and Technology', 'Dow University of Health Sciences', 'Fatima Jinnah Women University', 'Federal Urdu University of Arts, Science and Technology',
  'Forman Christian College', 'Ghulam Ishaq Khan Institute of Engineering Sciences and Technology', 'Gomal University', 'Government College University Faisalabad',
  'Government College University Lahore', 'Greenwich University', 'Hamdard University', 'Hazara University', 'Institute of Business Administration Karachi',
  'Institute of Business Management', 'Institute of Space Technology', 'International Islamic University Islamabad', 'Iqra University', 'Islamia College University Peshawar',
  'Islamia University of Bahawalpur', 'Isra University', 'Jinnah Sindh Medical University', 'Karakoram International University', 'KASB Institute of Technology',
  'Khyber Medical University', 'Kinnaird College for Women', 'King Edward Medical University', ' Lahore College for Women University', 'Lahore Garrison University',
  'Lahore School of Economics', 'Lahore University of Management Sciences (LUMS)', 'Mehran University of Engineering and Technology', 'Mohammad Ali Jinnah University',
  'National College of Arts', 'National Defence University', 'National Textile University', 'National University of Computer and Emerging Sciences (FAST-NUCES)',
  'National University of Medical Sciences', 'National University of Modern Languages', 'National University of Sciences and Technology (NUST)',
  'NED University of Engineering and Technology', 'Nishtar Medical University', 'Pakistan Institute of Development Economics', 'Pakistan Institute of Engineering and Applied Sciences',
  'Pakistan Institute of Fashion and Design', 'Pir Mehr Ali Shah Arid Agriculture University', 'Preston University', 'Quaid-i-Azam University', 'Riphah International University',
  'Shaheed Benazir Bhutto University', 'Shaheed Benazir Bhutto University of Veterinary and Animal Sciences', 'Shaheed Zulfiqar Ali Bhutto Institute of Science and Technology (SZABIST)',
  'Sindh Madressatul Islam University', 'Sukkur IBA University', 'The Islamia University of Bahawalpur', 'The University of Faisalabad', 'University of Agriculture Faisalabad',
  'University of Agriculture Peshawar', 'University of Azad Jammu and Kashmir', 'University of Balochistan', 'University of Central Punjab', 'University of Chakwal',
  'University of Chitral', 'University of Engineering and Technology Lahore', 'University of Engineering and Technology Peshawar', 'University of Engineering and Technology Taxila',
  'University of Gujrat', 'University of Haripur', 'University of Karachi', 'University of Lahore', 'University of Malakand', 'University of Mianwali',
  'University of Peshawar', 'University of Sargodha', 'University of Sindh', 'University of Swabi', 'University of Swat', 'University of Wah',
  'University of Veterinary and Animal Sciences Lahore', 'Virtual University of Pakistan', 'Women University Mardan', 'Women University Multan', 'Other Pakistani institution'
].sort((a, b) => a.localeCompare(b));

const getPakistanYear = () => Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Karachi', year: 'numeric' }).format(new Date()));
const graduationYears = Array.from({ length: getPakistanYear() - 1980 + 1 }, (_, index) => String(1980 + index));
const cgpaValues = Array.from({ length: 401 }, (_, index) => (index / 100).toFixed(2));

interface CareersProps {
  isActive?: boolean;
}

export const Careers: React.FC<CareersProps> = ({ isActive = false }) => {
  const { t } = useLanguage();
  const { data: careersContent } = useContent<CareersContent>('careers_section', {});
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantPec, setApplicantPec] = useState('');
  const [applicantUniversity, setApplicantUniversity] = useState('');
  const [applicantDiscipline, setApplicantDiscipline] = useState(t('careersDisciplineCivil'));
  const [applicantGradYear, setApplicantGradYear] = useState('2025');
  const [applicantCgpa, setApplicantCgpa] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [applicantCv, setApplicantCv] = useState<File | null>(null);

  // ✅ NEW: State to hold jobs (Database or Fallback)
  const [dynamicJobs, setDynamicJobs] = useState<JobOpening[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);

  // ✅ NEW: Fetch Jobs from Backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Backend API call (Make sure backend is running)
        const response = await fetch('http://localhost:4000/api/jobs');
        const data = await response.json();
        
        if (data.status === 'success' && data.data.length > 0) {
          setDynamicJobs(removeExpiredJobs(data.data));
        } else {
          // Fallback to static data if database is empty
          const staticJobs = Array.isArray(t('careersJobs')) ? t('careersJobs') : [];
          setDynamicJobs(removeExpiredJobs(staticJobs));
        }
      } catch (error) {
        console.error("Failed to fetch jobs from backend, using static data:", error);
        // Fallback to static data if backend is off
        const staticJobs = Array.isArray(t('careersJobs')) ? t('careersJobs') : [];
        setDynamicJobs(removeExpiredJobs(staticJobs));
      } finally {
        setIsLoadingJobs(false);
      }
    };

    fetchJobs();
  }, [t]);

  // ✅ Use dynamicJobs instead of static jobOpenings
  const jobOpenings = dynamicJobs;
  const categories = ['All', 'Graduate', 'Internship', 'Experienced', 'Fellowship', 'Mid-Level', 'High-Level'];

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'All': return t('careersFilterAll');
      case 'Graduate': return t('careersFilterGraduate');
      case 'Internship': return t('careersFilterInternship');
      case 'Experienced': return t('careersFilterExperienced');
      case 'Fellowship': return t('careersFilterFellowship');
      default: return cat;
    }
  };

  const filteredJobs = jobOpenings.filter((job) => {
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.division.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleApplyClick = (job: JobOpening) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
    setIsSubmitted(false);
    setErrorMsg('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !applicantPhone) return;

    if (!applicantCv) {
      setErrorMsg('Please upload your CV (PDF/DOC/DOCX)');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const formPayload = new FormData();
      formPayload.append('jobId', selectedJob?.id || '');
      formPayload.append('jobTitle', selectedJob?.title || '');
      formPayload.append('jobCategory', selectedJob?.category || '');
      formPayload.append('jobDivision', selectedJob?.division || '');
      formPayload.append('applicantName', applicantName);
      formPayload.append('applicantEmail', applicantEmail);
      formPayload.append('applicantPhone', applicantPhone);
      formPayload.append('applicantPec', applicantPec);
      formPayload.append('applicantUniversity', applicantUniversity);
      formPayload.append('applicantDiscipline', applicantDiscipline);
      formPayload.append('applicantGradYear', applicantGradYear);
      formPayload.append('applicantCgpa', applicantCgpa);
      formPayload.append('coverNote', coverNote);
      formPayload.append('cv', applicantCv);

      const response = await fetch('http://localhost:4000/api/applications', {
        method: 'POST',
        body: formPayload,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.errors?.join(', ') || 'Application submission failed');
      }

      setTrackingId(data.data.trackingId);
      setIsSubmitted(true);
    } catch (error: any) {
      console.error('❌ Application error:', error);
      setErrorMsg(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFormAndClose = () => {
    setIsApplyModalOpen(false);
    setSelectedJob(null);
    setIsSubmitted(false);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantPec('');
    setApplicantUniversity('');
    setApplicantCgpa('');
    setCoverNote('');
    setApplicantCv(null);
    setErrorMsg('');
  };

  useEffect(() => {
    if (isApplyModalOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isApplyModalOpen]);

  return (
    <section id="careers" aria-label={t('careersTag')} className={`relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-900 dark:bg-slate-950 text-white transition-all duration-500 overflow-hidden ${isActive ? 'ring-2 ring-red-500/20' : ''}`}>
      
      <div className="absolute inset-0 z-0 bg-cover bg-center opacity-15 pointer-events-none transition-opacity" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/92 to-slate-900 dark:from-slate-950 dark:via-slate-950/94 dark:to-slate-950"></div>
      </div>
      <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none"></div>
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-widest mb-3">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>{t('careersTag')}</span>
              {isActive && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">{careersContent.title || t('careersTitle')}</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">{careersContent.subtitle || t('careersSubtitle')}{careersContent.bannerText ? ` ${careersContent.bannerText}` : ''}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs">
              <Award className="h-4 w-4 text-red-500" />
              <div>
                <p className="font-bold text-white">{careersContent.pecBadge || t('careersPecBadge')}</p>
                <p className="text-[10px] text-slate-400">{careersContent.pecSub || t('careersPecSub')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <div>
                <p className="font-bold text-white">{careersContent.meritBadge || t('careersMeritBadge')}</p>
                <p className="text-[10px] text-slate-400">{careersContent.meritSub || t('careersMeritSub')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button key={cat} type="button" onClick={() => setSelectedCategory(cat)} className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${selectedCategory === cat ? 'bg-red-700 text-white shadow-lg shadow-red-700/20 scale-105' : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10'}`}>
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t('careersSearchPlaceholder')} className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-red-500 transition-colors" />
          </div>
        </div>

        {/* ✅ Show Loading State */}
        {isLoadingJobs ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-500 mx-auto mb-4"></div>
            <p className="text-slate-400 text-sm">Loading jobs...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12 rounded-2xl bg-white/5 border border-white/10">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">{t('careersNoResults')}</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">{t('careersNoResultsDesc')}</p>
            <button type="button" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="mt-4 px-4 py-2 rounded-lg bg-red-700 text-white text-xs font-bold hover:bg-red-600 transition-colors">{t('careersResetFilters')}</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/80 border border-white/10 p-6 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-950/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-[#831719] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${job.category === 'Graduate' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : job.category === 'Internship' ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30' : job.category === 'Fellowship' ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30' : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'}`}>{job.category}</span>
                    <span className="text-[11px] font-mono text-slate-400">ID: {job.id}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2">{job.title}</h3>
                  <p className="text-xs text-slate-400 font-medium mt-1">{job.division}</p>
                  <div className="mt-4 space-y-2 text-xs text-slate-300 border-t border-white/5 pt-3">
                    <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-red-500 flex-shrink-0" /><span className="truncate">{job.location}</span></div>
                    <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-red-500 flex-shrink-0" /><span className="truncate">{job.experience}</span></div>
                    <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-red-500 flex-shrink-0" /><span className="text-slate-400">{t('careersDeadline')}: <strong className="text-white">{formatJobDeadline(job.deadline)}</strong></span></div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.skills.slice(0, 3).map((skill) => (<span key={skill} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-300 font-mono">{skill}</span>))}
                    {job.skills.length > 3 && (<span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-slate-400">+{job.skills.length - 3}</span>)}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => { setSelectedJob(job); setIsApplyModalOpen(false); }} className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">{t('careersViewDetails')}</button>
                  <button type="button" onClick={() => handleApplyClick(job)} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition-all group-hover:shadow-md group-hover:shadow-red-700/30"><span>{t('careersApplyNow')}</span><ChevronRight className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* <div className="careers-cta-banner mt-12 rounded-2xl bg-gradient-to-r from-red-950/60 via-slate-900 to-red-950/60 border border-red-500/30 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/20 text-red-300 text-[11px] font-bold uppercase tracking-wider">{t('careersBannerTag')}</span>
            <h3 className="text-xl font-bold text-white">{t('careersBannerTitle')}</h3>
            <p className="careers-cta-banner-desc text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">{t('careersBannerDesc')}</p>
          </div>
         <div className="flex items-center gap-3 flex-shrink-0">
            <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 text-xs font-bold transition-all"><Mail className="h-3.5 w-3.5 text-red-400" /><span>{t('careersLiaiseHr')}</span></a>
            <button type="button" onClick={() => { const getJob = jobOpenings.find((j) => j.id === 'NES-GET-2026'); if (getJob) handleApplyClick(getJob); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition-all shadow-lg shadow-red-700/30"><span>{t('careersApplyGet')}</span><ArrowRight className="h-3.5 w-3.5" /></button>
          </div>
        </div> */}
      </div>

      {selectedJob && !isApplyModalOpen && (() => {
        const office = nespakLocations.find((location) => location.name === selectedJob.location);
        const address = selectedJob.address || office?.address || selectedJob.location;
        const mapEmbedUrl = selectedJob.mapUrl || office?.mapUrl || `https://www.google.com/maps?q=${encodeURIComponent(`${address}, Lahore`)}&output=embed`;
        const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${address}, Lahore`)}`;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedJob(null); }}>
            <section role="dialog" aria-modal="true" aria-labelledby="job-details-title" className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/20 bg-slate-900 p-6 text-white shadow-2xl sm:p-8">
              <button type="button" onClick={() => setSelectedJob(null)} aria-label={t('close')} className="absolute right-4 top-4 rounded-full bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"><X className="h-5 w-5" /></button>
              <div className="border-b border-white/10 pb-5 pr-10">
                <span className="text-[11px] font-bold uppercase tracking-widest text-red-400">{selectedJob.category} &bull; {selectedJob.division}</span>
                <h2 id="job-details-title" className="mt-2 text-2xl font-bold">{selectedJob.title}</h2>
                <p className="mt-2 text-sm text-slate-300">{selectedJob.description}</p>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-bold">Office location</h3>
                    <p className="mt-1 text-sm text-slate-300">{selectedJob.location}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{address}</p>
                    {office?.phone && <p className="mt-2 text-sm text-slate-300">Phone: <a href={`tel:${office.phone.replace(/[^\d+]/g, '')}`} className="underline decoration-white/30 underline-offset-2 hover:text-white">{office.phone}</a></p>}
                    {office && <p className="mt-2 text-[11px] text-slate-500">{office.listingType}</p>}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Experience</h3>
                    <p className="mt-1 text-sm text-slate-300">{selectedJob.experience}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Minimum qualification</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{selectedJob.qualification}</p>
                  </div>
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15">
                    <MapPin className="h-4 w-4 text-red-400" /> Get directions
                  </a>
                </div>
                <iframe
                  title={`Map to ${selectedJob.location}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-64 w-full rounded-xl border border-white/15 md:h-full md:min-h-72"
                />
              </div>
              <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
                <button type="button" onClick={() => handleApplyClick(selectedJob)} className="rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-600">Apply for this job</button>
              </div>
            </section>
          </div>
        );
      })()}

      {isApplyModalOpen && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="careers-apply-modal relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-white/20 p-6 sm:p-8 shadow-2xl">
            <button type="button" onClick={resetFormAndClose} className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors" aria-label={t('close')}><X className="h-5 w-5" /></button>

            {!isSubmitted ? (
              <div>
                <div className="mb-6 border-b border-white/10 pb-4">
                  <span className="text-[11px] font-bold text-red-400 uppercase tracking-widest">{careersContent.portalText || t('careersPortal')} &bull; {selectedJob.category} Cadre</span>
                  <h3 className="text-xl font-bold text-white mt-1">{selectedJob.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{selectedJob.division} &bull; {selectedJob.location}</p>
                </div>

                <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-2">
                  <p className="leading-relaxed"><strong className="text-white">{t('careersRoleOverview')}:</strong> {selectedJob.description}</p>
                  <p><strong className="text-white">{t('careersMinimumEligibility')}:</strong> {selectedJob.qualification}</p>
                  {selectedJob.pecRequired && (<p className="text-red-400 font-semibold flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" />{t('careersPecRequired')}</p>)}
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormName')} *</label>
                      <input type="text" required value={applicantName} onChange={(e) => setApplicantName(e.target.value)} placeholder={t('careersFormNamePlaceholder')} className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-red-500" />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormEmail')} *</label>
                      <input type="email" required value={applicantEmail} onChange={(e) => setApplicantEmail(e.target.value)} placeholder="applicant@domain.com" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-red-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormPhone')} *</label>
                      <input type="tel" required value={applicantPhone} onChange={(e) => setApplicantPhone(e.target.value)} placeholder="+92 300 1234567" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-red-500" />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormPec')}</label>
                      <input type="text" value={applicantPec} onChange={(e) => setApplicantPec(e.target.value)} placeholder="CIVIL/123456 or In Process" className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-red-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormDiscipline')}</label>
                      <select value={applicantDiscipline} onChange={(e) => setApplicantDiscipline(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-white/15 text-white focus:outline-none focus:border-red-500">
                        <option value="Civil Engineering">{t('careersDisciplineCivil')}</option>
                        <option value="Electrical Engineering">{t('careersDisciplineElectrical')}</option>
                        <option value="Mechanical Engineering">{t('careersDisciplineMechanical')}</option>
                        <option value="Water Resources">{t('careersDisciplineWater')}</option>
                        <option value="Environmental">{t('careersDisciplineEnvironmental')}</option>
                        <option value="Architecture">{t('careersDisciplineArchitecture')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormUniversity')} *</label>
                      <select required value={applicantUniversity} onChange={(e) => setApplicantUniversity(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-white/15 text-white focus:outline-none focus:border-red-500">
                        <option value="" disabled>Select university or institute</option>
                        {pakistanInstitutions.map((institution) => <option key={institution} value={institution}>{institution}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1">{t('careersFormGradYear')}</label>
                      <select value={applicantGradYear} onChange={(e) => setApplicantGradYear(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-white/15 text-white focus:outline-none focus:border-red-500">
                        {graduationYears.map((year) => <option key={year} value={year}>{year}</option>)}
                      </select>
                      <label className="block text-slate-300 font-semibold mb-1 mt-2">CGPA (out of 4.00)</label>
                      <select value={applicantCgpa} onChange={(e) => setApplicantCgpa(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-white/15 text-white focus:outline-none focus:border-red-500">
                        <option value="">Select CGPA</option>
                        {cgpaValues.map((cgpa) => <option key={cgpa} value={cgpa}>{cgpa}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Upload CV (PDF/DOC/DOCX) *
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        required
                        onChange={(e) => setApplicantCv(e.target.files?.[0] || null)}
                        className="block w-full text-xs text-slate-300 border border-white/15 rounded-lg cursor-pointer bg-white/5 file:mr-3 file:py-2 file:px-3 file:rounded-l-lg file:border-0 file:text-xs file:font-bold file:bg-red-700 file:text-white hover:file:bg-red-600 transition-colors"
                      />
                    </div>
                    {applicantCv && (
                      <p className="text-[10px] text-emerald-400 mt-1.5 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Selected: {applicantCv.name} ({(applicantCv.size / 1024).toFixed(1)} KB)
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">{t('careersFormCover')}</label>
                    <textarea spellCheck="true" rows={3} value={coverNote} onChange={(e) => setCoverNote(e.target.value)} placeholder={t('careersFormCoverPlaceholder')} className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-red-500"></textarea>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-red-600/20 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span>{t('careersFormEncryption')}</span>
                  </div>

                  <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
                    <button type="button" onClick={resetFormAndClose} className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors">{t('careersFormCancel')}</button>
                    <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition-all shadow-lg shadow-red-700/30 disabled:opacity-50 disabled:cursor-not-allowed">
                      <Send className="h-3.5 w-3.5" />
                      <span>{isSubmitting ? 'Submitting...' : t('careersFormSubmit')}</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="h-16 w-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto"><CheckCircle2 className="h-8 w-8" /></div>
                <h3 className="text-xl font-bold text-white">{careersContent.successTitle || t('careersSuccessTitle')}</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">{careersContent.successDesc || t('careersSuccessDesc')}</p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 max-w-sm mx-auto text-xs">
                  <p className="text-slate-400 text-[11px]">{t('careersTrackingLabel')}</p>
                  <p className="font-mono text-base font-bold text-white mt-1 tracking-wider">{trackingId}</p>
                  <p className="text-[10px] text-slate-400 mt-2">{t('careersSuccessEmailNote')}</p>
                </div>
                <div className="pt-4">
                  <button type="button" onClick={resetFormAndClose} className="px-6 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition-colors">{t('careersSuccessDone')}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
