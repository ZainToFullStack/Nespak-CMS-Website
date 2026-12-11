import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Moon, Sun, UserRound, Volume2, VolumeX } from 'lucide-react';
import { useAdminAuth } from '../contextt/AdminAuthContext';
import { useAdminNotifications } from '../contextt/NotificationContext';

const panel = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm admin-dark:border-slate-700 admin-dark:bg-slate-900 sm:p-6';
const labelClass = 'text-xs font-semibold uppercase tracking-wide text-slate-500 admin-dark:text-slate-400';
const controlClass = 'mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-700 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200';

export function AdminSettings() {
  const { admin, avatar, updateAvatar, theme, setAdminTheme } = useAdminAuth();
  const { muted, setMuted } = useAdminNotifications();
  const [avatarError, setAvatarError] = useState('');
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    setAvatarError('');
    if (!file) return;
    if (!file.type.startsWith('image/')) { setAvatarError('Choose an image file.'); return; }
    if (file.size > 2 * 1024 * 1024) { setAvatarError('Choose an image smaller than 2 MB.'); return; }
    setIsSavingAvatar(true);
    const reader = new FileReader();
    reader.onload = () => {
      try { if (typeof reader.result !== 'string') throw new Error('Could not read the selected image.'); updateAvatar(reader.result); }
      catch { setAvatarError('Could not save this image. Try a smaller file.'); }
      finally { setIsSavingAvatar(false); }
    };
    reader.onerror = () => { setAvatarError('Could not read the selected image.'); setIsSavingAvatar(false); };
    reader.readAsDataURL(file);
  };

  return <section className="space-y-6 text-slate-900 admin-dark:text-slate-100">
    <header><p className="text-xs font-bold uppercase tracking-[.18em] text-red-700 admin-dark:text-red-400">Preferences</p><h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Admin Settings</h1><p className="mt-1 text-sm text-slate-500 admin-dark:text-slate-400">Manage your profile and dashboard preferences.</p></header>

    <article className={panel}><div className="flex items-center gap-3"><span className="rounded-xl bg-red-50 p-2.5 text-red-700 admin-dark:bg-red-950/50 admin-dark:text-red-300"><UserRound className="h-5 w-5"/></span><div><h2 className="font-bold">Profile</h2><p className="text-sm text-slate-500 admin-dark:text-slate-400">Your account details and profile picture.</p></div></div>
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center"><div className="flex items-center gap-4"><div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 admin-dark:border-slate-700 admin-dark:bg-slate-800">{avatar ? <img src={avatar} alt="Admin profile" className="h-full w-full object-cover"/> : <UserRound className="h-8 w-8 text-slate-400"/>}</div><div><p className="font-semibold text-slate-900 admin-dark:text-white">{admin?.name || 'Admin'}</p><p className="text-sm text-slate-500 admin-dark:text-slate-400">{admin?.email || 'No email available'}</p></div></div><div className="sm:ml-auto"><input ref={fileInput} type="file" accept="image/*" onChange={handleAvatarChange} className="sr-only" aria-label="Upload profile picture"/><button type="button" onClick={() => fileInput.current?.click()} disabled={isSavingAvatar} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><ImagePlus className="h-4 w-4"/>{isSavingAvatar ? 'Saving…' : 'Upload picture'}</button>{avatar && <button type="button" onClick={() => updateAvatar(null)} className="ml-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-500 hover:text-red-700 admin-dark:text-slate-400">Remove</button>}</div></div>{avatarError && <p role="alert" className="mt-3 text-sm text-red-700 admin-dark:text-red-400">{avatarError}</p>}<p className="mt-3 text-xs text-slate-500 admin-dark:text-slate-400">Image files up to 2 MB are stored in this browser for this admin session.</p>
      <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 admin-dark:border-slate-700"><label className={labelClass}>Name<input readOnly value={admin?.name ?? ''} className={controlClass}/></label><label className={labelClass}>Email<input readOnly value={admin?.email ?? ''} className={controlClass}/></label></div>
    </article>

    <article className={panel}><div className="flex items-center gap-3"><span className="rounded-xl bg-red-50 p-2.5 text-red-700 admin-dark:bg-red-950/50 admin-dark:text-red-300">{muted ? <VolumeX className="h-5 w-5"/> : <Volume2 className="h-5 w-5"/>}</span><div><h2 className="font-bold">Notifications</h2><p className="text-sm text-slate-500 admin-dark:text-slate-400">Choose whether new activity displays toast alerts.</p></div></div><div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 admin-dark:border-slate-700"><div><p className="text-sm font-semibold">Toast alerts</p><p className="mt-1 text-xs text-slate-500 admin-dark:text-slate-400">The notification list and unread badge continue updating while muted.</p></div><button type="button" role="switch" aria-checked={!muted} onClick={() => setMuted(!muted)} className={`relative h-6 w-11 shrink-0 rounded-full transition ${muted ? 'bg-slate-300 admin-dark:bg-slate-600' : 'bg-red-700'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${muted ? 'left-1' : 'left-6'}`}/><span className="sr-only">{muted ? 'Unmute notifications' : 'Mute notifications'}</span></button></div></article>

    <article className={panel}><div className="flex items-center gap-3"><span className="rounded-xl bg-red-50 p-2.5 text-red-700 admin-dark:bg-red-950/50 admin-dark:text-red-300">{theme === 'dark' ? <Moon className="h-5 w-5"/> : <Sun className="h-5 w-5"/>}</span><div><h2 className="font-bold">Appearance</h2><p className="text-sm text-slate-500 admin-dark:text-slate-400">This preference applies only to the admin dashboard.</p></div></div><div className="mt-5 grid gap-3 sm:grid-cols-2"><button type="button" onClick={() => setAdminTheme('light')} aria-pressed={theme === 'light'} className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${theme === 'light' ? 'border-red-700 bg-red-50 text-red-800 admin-dark:border-red-500 admin-dark:bg-red-950/30 admin-dark:text-red-200' : 'border-slate-200 text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:text-slate-200 admin-dark:hover:bg-slate-800'}`}><Sun className="h-5 w-5"/><span><span className="block text-sm font-bold">Light</span><span className="block text-xs opacity-75">Bright workspace</span></span></button><button type="button" onClick={() => setAdminTheme('dark')} aria-pressed={theme === 'dark'} className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${theme === 'dark' ? 'border-red-700 bg-red-50 text-red-800 admin-dark:border-red-500 admin-dark:bg-red-950/30 admin-dark:text-red-200' : 'border-slate-200 text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:text-slate-200 admin-dark:hover:bg-slate-800'}`}><Moon className="h-5 w-5"/><span><span className="block text-sm font-bold">Dark</span><span className="block text-xs opacity-75">Low-light workspace</span></span></button></div></article>
  </section>;
}
