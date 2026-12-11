import { useCallback, useEffect, useState } from 'react';
import { Activity, BriefcaseBusiness, FileText, Mail, RotateCw } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import { CategoryScale, Chart as ChartJS, Filler, LinearScale, LineElement, BarElement, PointElement, Tooltip, Legend } from 'chart.js';
import { useAdminAuth } from '../contextt/AdminAuthContext';

ChartJS.register(CategoryScale, LinearScale, LineElement, BarElement, PointElement, Tooltip, Legend, Filler);
const API_BASE_URL = 'http://localhost:4000';
interface Stats { totalJobs: number; totalApplications: number; totalContacts: number; applicationsOverTime: { label: string; count: number }[]; jobsByCategory: { category: string; count: number }[] }
const emptyStats: Stats = { totalJobs: 0, totalApplications: 0, totalContacts: 0, applicationsOverTime: [], jobsByCategory: [] };
const cardClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm';

export function AdminDashboard() {
  const { token } = useAdminAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const fetchStats = useCallback(async () => {
    if (!token) { setError('Your admin session is unavailable. Please sign in again.'); return; }
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/stats`, { headers: { Authorization: `Bearer ${token}` } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.data) throw new Error(result.message || 'Could not load dashboard statistics.');
      setStats({ ...emptyStats, ...result.data }); setError(''); setUpdatedAt(new Date());
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not load dashboard statistics.'); }
  }, [token]);
  useEffect(() => { void fetchStats(); const timer = window.setInterval(() => void fetchStats(), 10_000); return () => window.clearInterval(timer); }, [fetchStats]);

  const lineData = { labels: stats?.applicationsOverTime.map((item) => item.label) ?? [], datasets: [{ label: 'Applications', data: stats?.applicationsOverTime.map((item) => item.count) ?? [], borderColor: '#b91c1c', backgroundColor: 'rgba(185,28,28,.1)', fill: true, tension: .35, pointRadius: 3 }] };
  const barData = { labels: stats?.jobsByCategory.map((item) => item.category) ?? [], datasets: [{ label: 'Jobs', data: stats?.jobsByCategory.map((item) => item.count) ?? [], backgroundColor: '#b91c1c', borderRadius: 6, maxBarThickness: 42 }] };
  const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#64748b' } }, y: { beginAtZero: true, ticks: { precision: 0, color: '#64748b' }, grid: { color: '#e2e8f0' } } } };
  const cards = [
    { label: 'Total jobs', value: stats?.totalJobs, icon: BriefcaseBusiness, description: 'Published opportunities' },
    { label: 'Applications', value: stats?.totalApplications, icon: FileText, description: 'Candidate submissions' },
    { label: 'Contact messages', value: stats?.totalContacts, icon: Mail, description: 'Website inquiries' },
  ];

  return <section className="space-y-6 text-slate-900">
    <header className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-red-700">Overview</p><h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Dashboard</h1><p className="mt-1 text-sm text-slate-500">Live recruitment and inquiry activity.</p></div><div className="flex items-center gap-3 text-xs text-slate-500">{updatedAt && <span>Updated {updatedAt.toLocaleTimeString()}</span>}<button onClick={() => void fetchStats()} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold shadow-sm hover:bg-slate-50"><RotateCw className="h-4 w-4"/>Refresh</button></div></header>
    {error && <div role="alert" className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}<button onClick={() => void fetchStats()} className="font-semibold underline">Retry</button></div>}
    {!stats && !error && <div role="status" className={`${cardClass} text-sm text-slate-500`}>Loading live dashboard data…</div>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map(({ label, value, icon: Icon, description }) => <article key={label} className={cardClass}><div className="flex items-start justify-between"><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-3 text-3xl font-black tracking-tight">{value?.toLocaleString() ?? '—'}</p></div><span className="rounded-xl bg-red-50 p-3 text-red-700"><Icon className="h-5 w-5"/></span></div><p className="mt-3 text-xs text-slate-500">{description}</p></article>)}</div>
    <div className="grid gap-5 xl:grid-cols-2"><article className={cardClass}><div className="mb-5 flex items-center gap-3"><span className="rounded-lg bg-red-50 p-2 text-red-700"><Activity className="h-4 w-4"/></span><div><h2 className="font-bold">Applications over time</h2><p className="text-xs text-slate-500">Daily submissions over the last 30 days</p></div></div><div className="h-72">{stats && (stats.applicationsOverTime.length ? <Line data={lineData} options={chartOptions}/> : <div className="flex h-full items-center justify-center text-sm text-slate-500">No application activity in this period.</div>)}</div></article>
      <article className={cardClass}><div className="mb-5 flex items-center gap-3"><span className="rounded-lg bg-red-50 p-2 text-red-700"><BriefcaseBusiness className="h-4 w-4"/></span><div><h2 className="font-bold">Jobs by category</h2><p className="text-xs text-slate-500">Current published opportunities</p></div></div><div className="h-72">{stats && (stats.jobsByCategory.length ? <Bar data={barData} options={chartOptions}/> : <div className="flex h-full items-center justify-center text-sm text-slate-500">No published jobs yet.</div>)}</div></article></div>
  </section>;
}
