import { useCallback, useEffect, useMemo, useState } from 'react';
import { Building2, CalendarDays, Mail, Reply, RotateCw, Search, Trash2 } from 'lucide-react';
import { useAdminAuth } from '../contextt/AdminAuthContext';

const API_BASE_URL = 'http://localhost:4000';

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  department?: string;
  createdAt: string;
}

interface ContactsResponse {
  status?: string;
  message?: string;
  data?: ContactMessage[];
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

export function AdminContacts() {
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { token } = useAdminAuth();

  const fetchContacts = useCallback(async () => {
    setIsLoading(true);
    setError('');

    if (!token) {
      setError('Your admin session is unavailable. Please sign in again.');
      setContacts([]);
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/contacts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = (await response.json().catch(() => null)) as ContactsResponse | ContactMessage[] | null;
      const serverMessage = result && !Array.isArray(result) ? result.message : undefined;
      const messages = Array.isArray(result) ? result : result?.data;

      if (!response.ok) {
        throw new Error(serverMessage || 'Could not load contact messages.');
      }
      if (!Array.isArray(messages)) {
        throw new Error(serverMessage || 'The server returned an unexpected contacts response.');
      }

      setContacts(messages);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load contact messages.');
      setContacts([]);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void fetchContacts();
  }, [fetchContacts]);

  const filteredContacts = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return contacts;
    return contacts.filter((contact) => `${contact.subject} ${contact.name} ${contact.email}`.toLocaleLowerCase().includes(normalized));
  }, [contacts, query]);

  const deleteContact = async (contact: ContactMessage) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    if (!token) { setError('Your admin session is unavailable. Please sign in again.'); return; }
    setDeletingId(contact._id);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/dashboard/contacts/${contact._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Could not delete contact message.');
      setContacts((current) => current.filter((item) => item._id !== contact._id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not delete contact message.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="space-y-6">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-700">Inbox</p>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-900">Contact Messages</h1>
        <p className="mt-1 text-sm text-slate-500">Website inquiries and messages from your visitors.</p>
      </header>

      {error && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
          <p>{error}</p>
          <button type="button" onClick={() => void fetchContacts()} className="inline-flex items-center gap-2 font-semibold text-red-800 hover:text-red-900">
            <RotateCw className="h-4 w-4" /> Try again
          </button>
        </div>
      )}

      <label className="relative block max-w-md">
        <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search subject, name, or email" aria-label="Search contacts by subject, name, or email" className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20" />
      </label>

      {isLoading ? (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-12 text-sm text-slate-500 shadow-sm" role="status">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-red-700" />
          Loading contact messages…
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
          <Mail className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="mt-3 font-bold text-slate-900">{contacts.length ? 'No matching messages' : 'No contacts found yet'}</h2>
          <p className="mt-1 text-sm text-slate-500">{contacts.length ? 'Try a different subject, name, or email.' : 'New website messages will appear here.'}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredContacts.map((contact) => (
            <article key={contact._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h2 className="break-words text-lg font-bold text-slate-900">{contact.subject || 'No subject'}</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                    <span className="font-semibold text-slate-700">{contact.name}</span>
                    <a className="inline-flex items-center gap-1.5 hover:text-red-700" href={`mailto:${contact.email}`}>
                      <Mail className="h-3.5 w-3.5" />{contact.email}
                    </a>
                  </div>
                  {contact.department && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      <Building2 className="h-3.5 w-3.5" />{contact.department}
                    </p>
                  )}
                </div>
                <time dateTime={contact.createdAt} className="inline-flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                  <CalendarDays className="h-4 w-4" />{formatDate(contact.createdAt)}
                </time>
              </div>

              <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">{contact.message}</p>

              <div className="mt-5 flex justify-end gap-2">
                <button type="button" disabled={deletingId === contact._id} onClick={() => void deleteContact(contact)} className="inline-flex items-center gap-2 rounded-xl bg-red-100 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white disabled:cursor-wait disabled:opacity-60">
                  <Trash2 className="h-4 w-4" />{deletingId === contact._id ? 'Deleting…' : 'Delete'}
                </button>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(`Re: ${contact.subject || 'Your NESPAK inquiry'}`)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  <Reply className="h-4 w-4" /> Reply via Email
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
