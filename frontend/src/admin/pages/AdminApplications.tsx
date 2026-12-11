import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDays, Download, Eye, FileText, Mail, Phone, RotateCw, Search, Trash2, X } from 'lucide-react';
import { useAdminAuth } from '../contextt/AdminAuthContext';

const API_BASE_URL = 'http://localhost:4000';
const STATUSES = ['new', 'reviewed', 'shortlisted', 'rejected'] as const;
type ApplicationStatus = typeof STATUSES[number];
interface Application { _id: string; applicantName: string; applicantEmail: string; applicantPhone?: string; applicantPec?: string; applicantUniversity?: string; applicantDiscipline?: string; applicantGradYear?: string | number; applicantCgpa?: string | number; coverNote?: string; jobTitle: string; jobCategory: string; trackingId: string; createdAt: string; status?: string; cvFile?: { path?: string; filename?: string } | null }
interface ApplicationsResponse { message?: string; data?: Application[] }
function formatDate(value: string) { const date = new Date(value); return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); }
function getCvUrl(path?: string) { if (!path) return null; return `${API_BASE_URL}/${encodeURI(path.replace(/\\/g, '/').replace(/^\/+/, ''))}`; }

export function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { token } = useAdminAuth();

  useEffect(() => {
    if (!isModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isModalOpen]);

  const fetchApplications = useCallback(async () => {
    setIsLoading(true); setError('');
    if (!token) { setError('Your admin session is unavailable. Please sign in again.'); setApplications([]); setIsLoading(false); return; }
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/applications`, { headers: { Authorization: `Bearer ${token}` } });
      const result = await response.json().catch(() => ({})) as ApplicationsResponse;
      if (!response.ok || !Array.isArray(result.data)) throw new Error(result.message || 'Could not load job applications.');
      setApplications(result.data);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not load job applications.'); setApplications([]); }
    finally { setIsLoading(false); }
  }, [token]);
  useEffect(() => { void fetchApplications(); }, [fetchApplications]);

  const categories = useMemo(() => [...new Set(applications.map((item) => item.jobCategory).filter(Boolean))].sort(), [applications]);
  const filtered = useMemo(() => applications.filter((item) => {
    const searchMatch = `${item.applicantName} ${item.applicantEmail}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
    return searchMatch && (category === 'All categories' || item.jobCategory === category);
  }), [applications, category, query]);

  const updateStatus = async (application: Application, status: ApplicationStatus) => {
    if (!token) { setError('Your admin session is unavailable. Please sign in again.'); return; }
    setUpdatingId(application._id); setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/applications/${application._id}/status`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ status }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Could not update application status.');
      setApplications((current) => current.map((item) => item._id === application._id ? { ...item, status } : item));
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not update application status.'); }
    finally { setUpdatingId(null); }
  };

  const deleteApplication = async (application: Application) => {
    if (!window.confirm('Are you sure you want to delete this application?')) return;
    if (!token) { setError('Your admin session is unavailable. Please sign in again.'); return; }
    setDeletingId(application._id); setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/applications/${application._id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Could not delete application.');
      setApplications((current) => current.filter((item) => item._id !== application._id));
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not delete application.'); }
    finally { setDeletingId(null); }
  };

  return <section className="space-y-6 text-slate-900">
    <header><p className="text-xs font-bold uppercase tracking-[.18em] text-red-700">Recruitment</p><h1 className="mt-2 text-2xl font-black tracking-tight">Job Applications</h1><p className="mt-1 text-sm text-slate-500">Review candidate details, update application status, and download CVs.</p></header>
    {error && <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between"><p>{error}</p><button type="button" onClick={() => void fetchApplications()} className="inline-flex items-center gap-2 font-semibold"><RotateCw className="h-4 w-4"/> Try again</button></div>}
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-bold">Applications received</h2><p className="mt-1 text-xs text-slate-500">{filtered.length} of {applications.length} candidates</p></div><div className="flex flex-col gap-3 sm:flex-row"><label className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or email" aria-label="Search by applicant name or email" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-red-500 sm:w-64"/></label><select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by job category" className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-red-500"><option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div></div>
      {isLoading ? <div className="p-12 text-center text-sm text-slate-500">Loading applications…</div> : filtered.length === 0 ? <div className="px-6 py-14 text-center"><FileText className="mx-auto h-8 w-8 text-slate-400"/><h2 className="mt-3 font-bold">{applications.length ? 'No matching applications' : 'No applications found yet'}</h2><p className="mt-1 text-sm text-slate-500">{applications.length ? 'Adjust your search or category filter.' : 'New candidate applications will appear here.'}</p></div> : <div className="overflow-x-auto"><table className="w-full min-w-[1080px] text-left"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3.5 font-semibold">Applicant</th><th className="px-5 py-3.5 font-semibold">Job applied for</th><th className="px-5 py-3.5 font-semibold">Contact</th><th className="px-5 py-3.5 font-semibold">Applied</th><th className="px-5 py-3.5 font-semibold">Status</th><th className="px-5 py-3.5 text-right font-semibold">CV</th></tr></thead><tbody className="divide-y divide-slate-200">{filtered.map((app) => { const cvUrl = getCvUrl(app.cvFile?.path); return <tr key={app._id} className="hover:bg-slate-50"><td className="px-5 py-4"><p className="font-semibold">{app.applicantName}</p><p className="mt-1 text-xs text-slate-500">Tracking ID: {app.trackingId}</p></td><td className="px-5 py-4"><p className="font-medium">{app.jobTitle}</p><p className="mt-1 text-xs text-slate-500">{app.jobCategory}</p></td><td className="px-5 py-4"><a href={`mailto:${app.applicantEmail}`} className="inline-flex items-center gap-2 text-sm hover:text-red-700"><Mail className="h-3.5 w-3.5 text-slate-400"/>{app.applicantEmail}</a><p className="mt-1.5 inline-flex items-center gap-2 text-xs text-slate-500"><Phone className="h-3.5 w-3.5"/>{app.applicantPhone || 'No phone provided'}</p></td><td className="px-5 py-4 text-sm text-slate-600"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-slate-400"/>{formatDate(app.createdAt)}</span></td><td className="px-5 py-4"><select aria-label={`Update status for ${app.applicantName}`} disabled={updatingId === app._id} value={STATUSES.includes((app.status || 'new').toLowerCase() as ApplicationStatus) ? (app.status || 'new').toLowerCase() : 'new'} onChange={(e) => void updateStatus(app, e.target.value as ApplicationStatus)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm capitalize outline-none focus:border-red-500 disabled:opacity-50">{STATUSES.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}</select></td><td className="px-5 py-4 text-right"><div className="flex justify-end gap-2">{cvUrl ? <a href={cvUrl} download={app.cvFile?.filename || undefined} className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-700 hover:text-white"><Download className="h-4 w-4"/>Download CV</a> : <span className="text-xs text-slate-400">No CV attached</span>}<button type="button" onClick={() => { setSelectedApp(app); setIsModalOpen(true); }} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"><Eye className="h-4 w-4"/>View Details</button><button type="button" disabled={deletingId === app._id} onClick={() => void deleteApplication(app)} className="inline-flex items-center gap-2 rounded-xl bg-red-100 px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white disabled:opacity-60"><Trash2 className="h-4 w-4"/>{deletingId === app._id ? 'Deleting...' : 'Delete'}</button></div></td></tr>; })}</tbody></table></div>}
    </div>
    {isModalOpen && selectedApp && (() => {
      const cvUrl = getCvUrl(selectedApp.cvFile?.path);
      const details = [
        ['Email', selectedApp.applicantEmail], ['Phone', selectedApp.applicantPhone], ['PEC Number', selectedApp.applicantPec],
        ['University / Institute', selectedApp.applicantUniversity], ['Degree Discipline', selectedApp.applicantDiscipline],
        ['Graduation Year', selectedApp.applicantGradYear], ['CGPA', selectedApp.applicantCgpa],
      ] as const;
      return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-md" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsModalOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="application-details-title" className="max-h-[90vh] w-full max-w-2xl animate-[modalIn_.18s_ease-out] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
          <header className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div><p className="text-xs font-bold uppercase tracking-wider text-red-700">Application details</p><h2 id="application-details-title" className="mt-1 text-2xl font-bold">{selectedApp.applicantName}</h2><p className="mt-1 text-sm text-slate-500">Tracking ID: {selectedApp.trackingId}</p></div>
            <button type="button" onClick={() => setIsModalOpen(false)} aria-label="Close details" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"><X className="h-5 w-5"/></button>
          </header>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2"><h3 className="text-sm font-bold text-slate-900">Job information</h3><p className="mt-2 font-medium">{selectedApp.jobTitle}</p><p className="mt-1 text-sm text-slate-600">{selectedApp.jobCategory}</p></div>
            {details.map(([label, value]) => <div key={label} className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 break-words text-sm text-slate-900">{value || 'Not provided'}</p></div>)}
            <div className="sm:col-span-2"><h3 className="text-sm font-bold text-slate-900">Cover note</h3><p className="mt-2 whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">{selectedApp.coverNote || 'No cover note provided.'}</p></div>
          </div>
          {cvUrl && <a href={cvUrl} download={selectedApp.cvFile?.filename || undefined} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800"><Download className="h-4 w-4"/>Download CV</a>}
        </section>
      </div>;
    })()}
  </section>;
}
