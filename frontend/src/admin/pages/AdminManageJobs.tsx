import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Clock3, Edit2, MapPin, Plus, Search, ShieldAlert, Trash2, X } from 'lucide-react';
import { useAdminAuth } from '../contextt/AdminAuthContext';
import { nespakLocations } from '../../data/nespakLocations';

const API_BASE_URL = 'http://localhost:4000';
const experienceOptions = [
  {
    value: 'Junior / Entry-Level (0–2 years)',
    description: 'Focuses on executing tightly scoped tasks, learning the codebase or systems, and receiving regular mentorship.',
  },
  {
    value: 'Mid-Level (2–5 years)',
    description: 'Works independently on features or small projects, troubleshoots issues, and helps onboard newer engineers.',
  },
  {
    value: 'Senior Engineer (5–8+ years)',
    description: 'Owns complex systems or features, drives team-level influence, and sets local technical direction.',
  },
  {
    value: 'Staff / Senior Staff Engineer (8–12+ years)',
    description: 'Owns multi-team, cross-functional architecture, and company-wide technical strategy.',
  },
  {
    value: 'Principal Engineer (12–15+ years)',
    description: '',
  },
  {
    value: 'Distinguished Engineer / Fellow (15+ years)',
    description: 'The apex of the technical track; influences entire industries, sets global standards, and solves company-defining problems.',
  },
  {
    value: 'Engineering Manager (8–10+ years)',
    description: 'Manages team delivery, performance, and career growth for a group of engineers.',
  },
  {
    value: 'Director of Engineering (12–20+ years)',
    description: '',
  },
];

interface Job {
  _id: string;
  id: string;
  title: string;
  category: 'Experienced' | 'Graduate' | 'Internship' | 'Fellowship' | 'Mid-Level' | 'High-Level';
  division: string;
  location: string;
  address: string;
  mapUrl: string;
  experience: string;
  qualification: string;
  pecRequired: boolean;
  deadline: string;
  description: string;
  skills?: string[];
  keyResponsibilities?: string[];
}

type JobFormData = Omit<Job, '_id' | 'skills' | 'keyResponsibilities'>;

const EMPTY_FORM: JobFormData = {
  id: '',
  title: '',
  category: 'Graduate',
  division: '',
  location: '',
  address: '',
  mapUrl: '',
  experience: '',
  qualification: '',
  pecRequired: false,
  deadline: '',
  description: '',
};

const toDateInputValue = (value?: string) => {
  if (!value) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
};

const toDeadlineDate = (date: string) => `${date}T23:59:59.999Z`;

const getLocalToday = () => {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
};

const formatDeadline = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
};

interface JobsResponse {
  status?: string;
  message?: string;
  data?: Job[];
}

async function readResponse<T>(response: Response): Promise<T> {
  return (await response.json().catch(() => ({}))) as T;
}

export function AdminManageJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState<JobFormData>(EMPTY_FORM);
  const [isExperienceDropdownOpen, setIsExperienceDropdownOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [deletingJobId, setDeletingJobId] = useState<string | null>(null);
  const { token } = useAdminAuth();

  const fetchJobs = useCallback(async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs`);
      const result = await readResponse<JobsResponse>(response);
      if (!response.ok || !Array.isArray(result.data)) {
        throw new Error(result.message || 'Could not load the jobs list.');
      }
      setJobs(result.data);
    } catch (cause) {
      setLoadError(cause instanceof Error ? cause.message : 'Could not load the jobs list.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchJobs();
  }, [fetchJobs]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    if (!query) return jobs;
    return jobs.filter((job) =>
      `${job.title} ${job.id}`.toLocaleLowerCase().includes(query),
    );
  }, [jobs, searchQuery]);

  const openCreateModal = () => {
    setEditingJob(null);
    setFormData(EMPTY_FORM);
    setIsExperienceDropdownOpen(false);
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (job: Job) => {
    setEditingJob(job);
    setIsExperienceDropdownOpen(false);
    setFormData({
      id: job.id ?? '',
      title: job.title ?? '',
      category: job.category ?? 'Graduate',
      division: job.division ?? '',
      location: job.location ?? '',
      address: job.address ?? nespakLocations.find((location) => location.name === job.location)?.address ?? '',
      mapUrl: job.mapUrl ?? nespakLocations.find((location) => location.name === job.location)?.mapUrl ?? '',
      experience: job.experience ?? '',
      qualification: job.qualification ?? '',
      pecRequired: Boolean(job.pecRequired),
      deadline: toDateInputValue(job.deadline),
      description: job.description ?? '',
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isSaving) return;
    setIsModalOpen(false);
    setEditingJob(null);
    setIsExperienceDropdownOpen(false);
    setFormError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    if (!formData.experience) {
      setFormError('Please select an experience level.');
      return;
    }
    if (!token) {
      setFormError('Your admin session has expired. Please sign in again.');
      return;
    }

    setIsSaving(true);
    try {
      const isEditing = Boolean(editingJob);
      const response = await fetch(
        isEditing
          ? `${API_BASE_URL}/api/jobs/${editingJob?._id}`
          : `${API_BASE_URL}/api/jobs`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            deadline: toDeadlineDate(formData.deadline),
            skills: editingJob?.skills ?? [],
            keyResponsibilities: editingJob?.keyResponsibilities ?? [],
          }),
        },
      );
      const result = await readResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(result.message || `Could not ${isEditing ? 'update' : 'create'} the job.`);
      }
      setIsModalOpen(false);
      setEditingJob(null);
      await fetchJobs();
    } catch (cause) {
      setFormError(cause instanceof Error ? cause.message : 'Could not save the job.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (job: Job) => {
    if (!window.confirm(`Delete “${job.title}”? This action cannot be undone.`)) return;
    if (!token) {
      setLoadError('Your admin session has expired. Please sign in again.');
      return;
    }

    setDeletingJobId(job._id);
    setLoadError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs/${job._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await readResponse<{ message?: string }>(response);
      if (!response.ok) throw new Error(result.message || 'Could not delete this job.');
      setJobs((currentJobs) => currentJobs.filter((item) => item._id !== job._id));
    } catch (cause) {
      setLoadError(cause instanceof Error ? cause.message : 'Could not delete this job.');
    } finally {
      setDeletingJobId(null);
    }
  };

  const updateForm = <K extends keyof JobFormData>(key: K, value: JobFormData[K]) => {
    setFormData((current) => ({ ...current, [key]: value }));
  };

  const fieldClassName = 'w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20';

  return (
    <section className="space-y-6 text-slate-900">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">Career opportunities</p>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Manage Jobs</h1>
          <p className="mt-1 text-sm text-slate-500">Create, update, and manage published opportunities.</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          <Plus className="h-4 w-4" /> Add New Job
        </button>
      </header>

      {loadError && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2"><ShieldAlert className="h-4 w-4 shrink-0" />{loadError}</span>
          <button type="button" onClick={() => void fetchJobs()} className="font-semibold text-red-800 underline underline-offset-4">Try again</button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="font-bold text-slate-900">All opportunities</h2>
            <p className="mt-1 text-xs text-slate-500">{jobs.length} {jobs.length === 1 ? 'position' : 'positions'}</p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search title or job ID..."
              aria-label="Search jobs by title or job ID"
              className="w-full rounded-xl border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-4 font-bold">Position</th>
                <th scope="col" className="px-5 py-4 font-bold">Category</th>
                <th scope="col" className="px-5 py-4 font-bold">Location</th>
                <th scope="col" className="px-5 py-4 font-bold">Deadline</th>
                <th scope="col" className="px-5 py-4 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {isLoading ? (
                <tr><td colSpan={5} className="px-5 py-12 text-center text-sm text-slate-500">Loading jobs…</td></tr>
              ) : filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center">
                    <p className="text-sm font-semibold text-slate-900">{jobs.length ? 'No matching jobs' : 'No jobs yet'}</p>
                    <p className="mt-1 text-xs text-slate-500">{jobs.length ? 'Try another title or job ID.' : 'Add a job to publish a new opportunity.'}</p>
                  </td>
                </tr>
              ) : filteredJobs.map((job) => (
                <tr key={job._id} className="transition-colors hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-slate-900">{job.title}</p>
                    <p className="mt-1 font-mono text-xs text-slate-500">{job.id}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{job.category}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-red-500" />{job.location}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-slate-500" />{formatDeadline(job.deadline)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(job)}
                        aria-label={`Edit ${job.title}`}
                        title="Edit job"
                        className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500/40"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(job)}
                        disabled={deletingJobId === job._id}
                        aria-label={`Delete ${job.title}`}
                        title="Delete job"
                        className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500/40 disabled:cursor-wait disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-md" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="job-modal-title" className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
            <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
              <div>
                <h2 id="job-modal-title" className="text-lg font-bold text-slate-900">{editingJob ? 'Edit Job' : 'Add New Job'}</h2>
                <p className="mt-1 text-xs text-slate-500">Enter the details for this opportunity.</p>
              </div>
              <button type="button" onClick={closeModal} aria-label="Close dialog" className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"><X className="h-5 w-5" /></button>
            </header>

            <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
              {formError && <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />{formError}</div>}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Job ID
                  <input required value={formData.id} onChange={(event) => updateForm('id', event.target.value)} placeholder="NES-CIV-001" className={fieldClassName} />
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Job title
                  <input required spellCheck="true" value={formData.title} onChange={(event) => updateForm('title', event.target.value)} placeholder="Senior Civil Engineer" className={fieldClassName} />
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Category
                  <select value={formData.category} onChange={(event) => updateForm('category', event.target.value as JobFormData['category'])} className={fieldClassName}>
                    <option value="Graduate">Graduate</option>
                    <option value="Internship">Internship</option>
                    <option value="Experienced">Experienced</option>
                    <option value="Fellowship">Fellowship</option>
                    <option value="Mid-Level">Mid-Level</option>
                    <option value="High-Level">High-Level</option>
                  </select>
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Division
                  <input required value={formData.division} onChange={(event) => updateForm('division', event.target.value)} placeholder="Water Resources" className={fieldClassName} />
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Location
                  <select
                    required
                    value={formData.location}
                    onChange={(event) => {
                      const selectedLocation = nespakLocations.find((location) => location.name === event.target.value);
                      setFormData((current) => ({
                        ...current,
                        location: event.target.value,
                        address: selectedLocation?.address ?? '',
                        mapUrl: selectedLocation?.mapUrl ?? '',
                      }));
                    }}
                    className={`${fieldClassName} bg-white admin-dark:bg-slate-800 admin-dark:text-white`}
                  >
                    <option value="" disabled>Select a Lahore location</option>
                    {formData.location && !nespakLocations.some((location) => location.name === formData.location) && (
                      <option value={formData.location}>{formData.location}</option>
                    )}
                    {nespakLocations.map((location) => (
                      <option key={location.name} value={location.name}>{location.name}</option>
                    ))}
                  </select>
                  {formData.address && <span className="block text-[11px] font-normal text-slate-500 admin-dark:text-slate-400">{formData.address}</span>}
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Deadline
                  <input required type="date" min={getLocalToday()} value={formData.deadline} onChange={(event) => updateForm('deadline', event.target.value)} className={fieldClassName} />
                </label>
                <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                  <span id="job-experience-label">Experience</span>
                  <div
                    className="relative"
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        setIsExperienceDropdownOpen(false);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') setIsExperienceDropdownOpen(false);
                    }}
                  >
                    <button
                      type="button"
                      aria-labelledby="job-experience-label"
                      aria-label={`Experience: ${formData.experience || 'Select an experience level'}`}
                      aria-haspopup="listbox"
                      aria-expanded={isExperienceDropdownOpen}
                      aria-required="true"
                      onClick={() => setIsExperienceDropdownOpen((open) => !open)}
                      className={`${fieldClassName} flex items-center justify-between text-left bg-white admin-dark:bg-slate-800 admin-dark:text-white`}
                    >
                      <span className={formData.experience ? '' : 'text-slate-500'}>
                        {formData.experience || 'Select an experience level'}
                      </span>
                      <span aria-hidden="true" className="ml-3 text-slate-500">▾</span>
                    </button>
                    {isExperienceDropdownOpen && (
                      <div
                        role="listbox"
                        aria-labelledby="job-experience-label"
                        className="absolute left-0 right-0 top-full z-30 mt-1 max-h-64 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white shadow-xl admin-dark:border-slate-700 admin-dark:bg-slate-900"
                      >
                        {formData.experience && !experienceOptions.some((option) => option.value === formData.experience) && (
                          <button type="button" role="option" aria-selected="true" onClick={() => setIsExperienceDropdownOpen(false)} className="block w-full border-b border-slate-200 px-3.5 py-3 text-left text-slate-900 admin-dark:border-slate-700 admin-dark:text-white">
                            {formData.experience}
                          </button>
                        )}
                        {experienceOptions.map((option) => (
                          <div key={option.value}>
                            {option.value === 'Engineering Manager (8–10+ years)' && (
                              <p className="border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-400">Leadership / Management Track</p>
                            )}
                            <button
                              type="button"
                              role="option"
                              aria-selected={formData.experience === option.value}
                              onClick={() => {
                                updateForm('experience', option.value);
                                setIsExperienceDropdownOpen(false);
                              }}
                              className={`block w-full border-b border-slate-100 px-3.5 py-3 text-left last:border-b-0 hover:bg-red-50 admin-dark:border-slate-800 admin-dark:hover:bg-slate-800 ${formData.experience === option.value ? 'bg-red-50 text-red-800 admin-dark:bg-red-950/40 admin-dark:text-red-200' : 'text-slate-900 admin-dark:text-slate-100'}`}
                            >
                              <span className="block font-semibold">{option.value}</span>
                              {option.description && <span className="mt-1 block font-normal leading-5 text-slate-500 admin-dark:text-slate-400">{option.description}</span>}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <label className="space-y-1.5 text-xs font-semibold text-slate-700">Qualification
                  <input required spellCheck="true" value={formData.qualification} onChange={(event) => updateForm('qualification', event.target.value)} placeholder="Bachelor’s degree in Civil Engineering" className={fieldClassName} />
                </label>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-700">
                <input type="checkbox" checked={formData.pecRequired} onChange={(event) => updateForm('pecRequired', event.target.checked)} className="h-4 w-4 accent-red-600" />
                PEC registration required
              </label>

              <label className="block space-y-1.5 text-xs font-semibold text-slate-700">Description
                <textarea required spellCheck="true" rows={5} value={formData.description} onChange={(event) => updateForm('description', event.target.value)} placeholder="Describe the role and its responsibilities..." className={`${fieldClassName} resize-y`} />
              </label>

              <footer className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeModal} disabled={isSaving} className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={isSaving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-600 disabled:cursor-wait disabled:opacity-60">
                  {isSaving ? 'Saving…' : editingJob ? 'Save Changes' : 'Create Job'}
                </button>
              </footer>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
