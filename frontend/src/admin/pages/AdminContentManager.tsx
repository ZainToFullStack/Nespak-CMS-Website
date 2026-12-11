import { useEffect, useState, type ChangeEvent } from 'react';
import {
  BriefcaseBusiness,
  BookOpen,
  FolderKanban,
  Home,
  Info,
  Link as LinkIcon,
  Layers,
  LoaderCircle,
  Phone,
  Plus,
  Save,
  SlidersHorizontal,
  Trash2,
  Users,
  type LucideIcon,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAdminAuth } from '../contextt/AdminAuthContext';
import { SUB_PAGES } from '../../subPages';

type SectionKey = 'home_hero' | 'about_section' | 'services_section' | 'projects_section' | 'sectors_section' | 'sector_details' | 'subpage_manager' | 'endorsements_section' | 'client_logos_section' | 'project_stats_section' | 'advanced_services_section' | 'careers_section' | 'footer_section' | 'contact_info';
type FormData = Record<string, unknown>;
type Field = { name: string; label: string; multiline?: boolean; placeholder?: string };
type ContentItem = Record<string, any>;

const sections: Array<{ key: SectionKey; label: string; icon: LucideIcon; description: string }> = [
  { key: 'home_hero', label: 'Home Hero', icon: Home, description: 'The main headline, supporting text, and call to action shown on the home page.' },
  { key: 'about_section', label: 'About', icon: Info, description: 'The title and overview shown in the About section.' },
  { key: 'services_section', label: 'Services', icon: BriefcaseBusiness, description: 'Manage the services displayed on your website.' },
  { key: 'projects_section', label: 'Projects', icon: FolderKanban, description: 'Manage featured projects and their details.' },
  { key: 'endorsements_section', label: 'Client Endorsements', icon: Users, description: 'Manage client quotes, names, roles, tags, and verification labels.' },
  { key: 'client_logos_section', label: 'Client Logos', icon: LinkIcon, description: 'Manage image URLs in the client logo marquee.' },
  { key: 'project_stats_section', label: 'Project Statistics', icon: FolderKanban, description: 'Edit the project statistics heading and slider cards.' },
  { key: 'sectors_section', label: 'Sectors Slider', icon: Layers, description: 'Manage the cards shown in the NESPAK Sectors slider.' },
  { key: 'sector_details', label: 'Sector Detail Pages', icon: Layers, description: 'Edit the banner, introduction, and statistics for each sector page.' },
  { key: 'subpage_manager', label: 'Nested Subpages', icon: BookOpen, description: 'Edit nested page text, images, capability cards, metrics, and gallery content.' },
  { key: 'advanced_services_section', label: 'Advanced Services', icon: SlidersHorizontal, description: 'Edit the Advanced NESPAK Services heading and slider slides.' },
  { key: 'careers_section', label: 'Careers', icon: Users, description: 'Update the careers and graduate trainee section.' },
  { key: 'footer_section', label: 'Footer', icon: LinkIcon, description: 'Update the about text and contact details shown in the footer.' },
  { key: 'contact_info', label: 'Contact', icon: Phone, description: 'Update the public contact details.' },
];

const defaults: Record<SectionKey, FormData> = {
  home_hero: { title: '', subtitle: '', buttonText: '', imageUrl: '', heroBadgeText: '', locationText: '', statText: '' },
  about_section: { title: '', headline: '', paragraph: '', imageUrl: '', since1973: '', headquarters: '', headquartersLocation: '', established: '', employees: '', turnover: '', countriesServed: '', pillars: [] },
  services_section: { title: '', subtitle: '', items: [] },
  projects_section: { title: '', subtitle: '', items: [], metrics: [] },
  endorsements_section: { items: [] },
  client_logos_section: { items: [] },
  project_stats_section: { headerTitle: '', headerParagraph: '', items: [] },
  sectors_section: { title: '', items: [] },
  sector_details: { slug: '', bannerTitle: '', bannerImage: '', introTitle: '', introParagraphs: [], stats: [] },
  subpage_manager: { slug: '', parent: '', parentLabel: '', eyebrow: '', title: '', subtitle: '', heroImage: '', paragraphs: [], cardsJson: '[]', galleryJson: '[]', metricsJson: '[]', closing: '' },
  advanced_services_section: { headerTitle: '', headerParagraph: '', slides: [] },
  careers_section: { title: '', subtitle: '', bannerText: '' },
  footer_section: { aboutText: '', address: '', phone: '', email: '' },
  contact_info: { phone: '', email: '', address: '' },
};

const fields: Partial<Record<SectionKey, Field[]>> = {
  home_hero: [
    { name: 'title', label: 'Title' },
    { name: 'subtitle', label: 'Subtitle', multiline: true },
    { name: 'buttonText', label: 'Button text' },
    { name: 'imageUrl', label: 'Background image URL', placeholder: 'https://example.com/image.jpg' },
    { name: 'heroBadgeText', label: 'Hero badge text' },
    { name: 'locationText', label: 'Location text' },
    { name: 'statText', label: 'Project statistic' },
  ],
  about_section: [
    { name: 'title', label: 'Title' },
    { name: 'headline', label: 'Headline' },
    { name: 'paragraph', label: 'Paragraph', multiline: true },
    { name: 'imageUrl', label: 'About image URL', placeholder: 'https://example.com/image.jpg' },
    { name: 'since1973', label: 'Established badge text' },
    { name: 'headquarters', label: 'Headquarters label' },
    { name: 'headquartersLocation', label: 'Headquarters location', multiline: true },
    { name: 'established', label: 'Established statistic' },
    { name: 'employees', label: 'Employees statistic' },
    { name: 'turnover', label: 'Turnover statistic' },
    { name: 'countriesServed', label: 'Countries served statistic' },
  ],
  services_section: [
    { name: 'title', label: 'Title' },
    { name: 'subtitle', label: 'Subtitle', multiline: true },
  ],
  projects_section: [
    { name: 'title', label: 'Title' },
    { name: 'subtitle', label: 'Subtitle', multiline: true },
  ],
  project_stats_section: [
    { name: 'headerTitle', label: 'Section heading' },
    { name: 'headerParagraph', label: 'Section paragraph', multiline: true },
  ],
  sectors_section: [{ name: 'title', label: 'Section title' }],
  sector_details: [
    { name: 'bannerTitle', label: 'Banner title' },
    { name: 'bannerImage', label: 'Banner image URL' },
    { name: 'introTitle', label: 'Introduction heading' },
    { name: 'introParagraphs', label: 'Introduction paragraphs (one per line)', multiline: true },
  ],
  subpage_manager: [
    { name: 'parentLabel', label: 'Breadcrumb label' },
    { name: 'eyebrow', label: 'Eyebrow' },
    { name: 'title', label: 'Page title' },
    { name: 'subtitle', label: 'Subtitle', multiline: true },
    { name: 'heroImage', label: 'Hero image URL' },
    { name: 'paragraphs', label: 'Paragraphs (one per line)', multiline: true },
    { name: 'cardsJson', label: 'Capability cards (JSON array)', multiline: true },
    { name: 'galleryJson', label: 'Gallery items (JSON array)', multiline: true },
    { name: 'metricsJson', label: 'Metrics (JSON array)', multiline: true },
    { name: 'closing', label: 'Closing paragraph', multiline: true },
  ],
  advanced_services_section: [
    { name: 'headerTitle', label: 'Section heading' },
    { name: 'headerParagraph', label: 'Section paragraph', multiline: true },
  ],
  careers_section: [
    { name: 'title', label: 'Title' },
    { name: 'subtitle', label: 'Subtitle', multiline: true },
    { name: 'bannerText', label: 'Banner text', multiline: true },
    { name: 'pecBadge', label: 'PEC badge' },
    { name: 'pecSub', label: 'PEC supporting text' },
    { name: 'meritBadge', label: 'Merit badge' },
    { name: 'meritSub', label: 'Merit supporting text' },
    { name: 'portalText', label: 'Application portal text' },
    { name: 'successTitle', label: 'Application success title' },
    { name: 'successDesc', label: 'Application success description', multiline: true },
  ],
  footer_section: [
    { name: 'aboutText', label: 'About text', multiline: true },
    { name: 'address', label: 'Address', multiline: true },
    { name: 'phone', label: 'Phone' },
    { name: 'email', label: 'Email' },
    { name: 'certPec', label: 'PEC certification' },
    { name: 'certFidic', label: 'FIDIC certification' },
    { name: 'certGlobal', label: 'Global presence certification' },
    { name: 'rightsText', label: 'Copyright rights text' },
    { name: 'stateEnterprise', label: 'State enterprise text', multiline: true },
  ],
  contact_info: [
    { name: 'phone', label: 'Phone' },
    { name: 'email', label: 'Email' },
    { name: 'address', label: 'Address', multiline: true },
    { name: 'contactTag', label: 'Section eyebrow' },
    { name: 'title', label: 'Title' },
    { name: 'subtitle', label: 'Subtitle', multiline: true },
    { name: 'sendMessage', label: 'Form heading' },
    { name: 'formSubtitle', label: 'Form subtitle', multiline: true },
    { name: 'fullName', label: 'Full name label' },
    { name: 'namePlaceholder', label: 'Name placeholder' },
    { name: 'emailAddress', label: 'Email label' },
    { name: 'emailPlaceholder', label: 'Email placeholder' },
    { name: 'department', label: 'Department label' },
    { name: 'subject', label: 'Subject label' },
    { name: 'subjectPlaceholder', label: 'Subject placeholder' },
    { name: 'message', label: 'Message label' },
    { name: 'messagePlaceholder', label: 'Message placeholder', multiline: true },
    { name: 'sendMessageBtn', label: 'Submit button' },
    { name: 'messageSent', label: 'Success heading' },
    { name: 'messageSentDesc', label: 'Success description', multiline: true },
    { name: 'visitUs', label: 'Address card heading' },
    { name: 'callUs', label: 'Phone card heading' },
    { name: 'emailUs', label: 'Email card heading' },
    { name: 'workingHours', label: 'Working hours' },
    { name: 'followUs', label: 'Social links heading' },
    { name: 'responseTime', label: 'Response time heading' },
    { name: 'within24Hours', label: 'Response time commitment' },
    { name: 'confidentialityNote', label: 'Confidentiality note' },
    { name: 'submittingText', label: 'Submitting button text' },
  ],
};

function makeSubpageFormData(slug: string, incoming: FormData = {}): FormData {
  const localPage = SUB_PAGES.find((page) => page.slug === slug) as unknown as FormData | undefined;
  const hasSavedPageContent = Boolean(
    incoming.title || incoming.eyebrow || incoming.subtitle || incoming.heroImage || incoming.closing ||
    (Array.isArray(incoming.paragraphs) && incoming.paragraphs.length) ||
    (Array.isArray(incoming.cards) && incoming.cards.length) ||
    (Array.isArray(incoming.gallery) && incoming.gallery.length) ||
    (Array.isArray(incoming.metrics) && incoming.metrics.length)
  );
  const pageData = hasSavedPageContent ? { ...localPage, ...incoming } : localPage || incoming;
  return {
    ...defaults.subpage_manager,
    ...pageData,
    cardsJson: JSON.stringify(pageData.cards ?? [], null, 2),
    galleryJson: JSON.stringify(pageData.gallery ?? [], null, 2),
    metricsJson: JSON.stringify(pageData.metrics ?? [], null, 2),
  };
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const sectorSlugs = ['architecture-planning', 'agriculture', 'building-services', 'communication', 'energy', 'environment', 'gis', 'industry', 'information-technology', 'oil-gas-petrochemical', 'public-health-engineering', 'water-resources-dam-engineering'];
const panelClass = 'rounded-2xl border border-slate-200 bg-white shadow-sm admin-dark:border-slate-800 admin-dark:bg-slate-900';
const inputClass = 'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/15 admin-dark:border-white/10 admin-dark:bg-slate-900 admin-dark:text-white admin-dark:placeholder:text-slate-500';
const labelClass = 'block text-sm font-semibold text-slate-700 admin-dark:text-slate-200';

function toText(value: unknown): string {
  if (Array.isArray(value)) return value.map(String).join(', ');
  return typeof value === 'string' || typeof value === 'number' ? String(value) : '';
}

export function AdminContentManager() {
  const { token } = useAdminAuth();
  const [activeTab, setActiveTab] = useState<SectionKey>('home_hero');
  const [selectedDetailSlug, setSelectedDetailSlug] = useState(sectorSlugs[0]);
  const [selectedSubpageSlug, setSelectedSubpageSlug] = useState(SUB_PAGES[0].slug);
  const [formData, setFormData] = useState<FormData>(defaults.home_hero);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const activeSection = sections.find((section) => section.key === activeTab)!;

  const selectedSubpageParts = selectedSubpageSlug.split('/');
  const contentKey = activeTab === 'sector_details'
    ? `sector_detail_${selectedDetailSlug}`
    : activeTab === 'subpage_manager'
      ? `subpage_${selectedSubpageParts[0]}_${selectedSubpageParts[1]}`
      : activeTab;
  const fetchContent = async (key: SectionKey, signal?: AbortSignal) => {
    const requestKey = key === 'sector_details'
      ? `sector_detail_${selectedDetailSlug}`
      : key === 'subpage_manager'
        ? `subpage_${selectedSubpageParts[0]}_${selectedSubpageParts[1]}`
        : key;
    const response = await fetch(`${API_BASE_URL}/content/${requestKey}`, { signal });
    if (!response.ok) throw new Error(`Could not load content (${response.status}).`);
    const result = await response.json();
    const incoming = result?.data && typeof result.data === 'object' && !Array.isArray(result.data) ? result.data as FormData : {};
    if (key === 'subpage_manager') {
      setFormData(makeSubpageFormData(selectedSubpageSlug, incoming));
    } else {
      setFormData({ ...defaults[key], ...incoming });
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setLoadError('');
    fetchContent(activeTab, controller.signal)
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== 'AbortError') {
          setFormData(activeTab === 'subpage_manager' ? makeSubpageFormData(selectedSubpageSlug) : defaults[activeTab]);
          setLoadError(error.message);
          toast.error(error.message);
        }
      })
      .finally(() => { if (!controller.signal.aborted) setIsLoading(false); });
    return () => controller.abort();
  }, [activeTab, selectedDetailSlug, selectedSubpageSlug]);

  const updateField = (name: string, value: unknown) => setFormData((current) => ({ ...current, [name]: value }));

  const items = Array.isArray(formData.items) ? formData.items as ContentItem[] : [];
  const detailStats = Array.isArray(formData.stats) ? formData.stats as ContentItem[] : [];
  const slides = Array.isArray(formData.slides) ? formData.slides as ContentItem[] : [];
  const projectMetrics = Array.isArray(formData.metrics) ? formData.metrics as ContentItem[] : [];
  const pillars = Array.isArray(formData.pillars) ? formData.pillars as Array<{ title?: string; description?: string }> : [];
  const itemFields = activeTab === 'services_section'
    ? [
        { name: 'title', label: 'Service name' },
        { name: 'description', label: 'Description', multiline: true },
        { name: 'category', label: 'Category' },
        { name: 'image', label: 'Image URL' },
        { name: 'tags', label: 'Tags (comma-separated)' },
        { name: 'metrics', label: 'Metric' },
      ]
    : activeTab === 'endorsements_section'
      ? [
          { name: 'quote', label: 'Client quote', multiline: true },
          { name: 'name', label: 'Client / organization' },
          { name: 'role', label: 'Role' },
          { name: 'tag', label: 'Sector tag' },
          { name: 'verified', label: 'Verification label' },
          { name: 'icon', label: 'Icon name (building or shield)' },
        ]
    : activeTab === 'project_stats_section'
      ? [
          { name: 'value', label: 'Value' },
          { name: 'label', label: 'Label' },
          { name: 'subtitle', label: 'Subtitle', multiline: true },
        ]
    : activeTab === 'sectors_section'
      ? [
          { name: 'slug', label: 'Sector slug' },
          { name: 'title', label: 'Sector title' },
          { name: 'description', label: 'Description', multiline: true },
          { name: 'image', label: 'Image URL' },
        ]
      : [
        { name: 'name', label: 'Project name' },
        { name: 'description', label: 'Description', multiline: true },
        { name: 'location', label: 'Location' },
        { name: 'category', label: 'Category' },
        { name: 'year', label: 'Year' },
        { name: 'image', label: 'Image URL' },
        { name: 'metric', label: 'Project metric' },
      ];

  const updateItem = (index: number, name: string, value: string) => {
    setFormData((current) => {
      const currentItems = Array.isArray(current.items) ? [...current.items as ContentItem[]] : [];
      const fieldValue = name === 'tags'
        ? value.split(',').map((tag) => tag.trim()).filter(Boolean)
        : value;
      currentItems[index] = { ...currentItems[index], [name]: fieldValue };
      return { ...current, items: currentItems };
    });
  };

  const addItem = () => {
    setFormData((current) => {
      const currentItems = Array.isArray(current.items) ? [...current.items as ContentItem[]] : [];
      const nextId = currentItems.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
      const newItem = activeTab === 'services_section'
        ? { id: nextId, title: '', description: '', category: '', image: '', tags: [], metrics: '' }
        : activeTab === 'endorsements_section'
          ? { quote: '', name: '', role: '', tag: '', verified: '', icon: 'building' }
          : activeTab === 'project_stats_section'
            ? { value: '', label: '', subtitle: '' }
        : activeTab === 'client_logos_section'
          ? ''
          : activeTab === 'sectors_section'
          ? { slug: '', title: '', description: '', image: '' }
          : { id: nextId, name: '', description: '', location: '', category: '', year: '', image: '', metric: '' };
      return { ...current, items: [...currentItems, newItem] };
    });
  };

  const removeItem = (index: number) => {
    setFormData((current) => ({
      ...current,
      items: (Array.isArray(current.items) ? current.items as ContentItem[] : []).filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const updateLogo = (index: number, value: string) => setFormData((current) => {
    const currentItems = Array.isArray(current.items) ? [...current.items] : [];
    currentItems[index] = value;
    return { ...current, items: currentItems };
  });

  const updateSlide = (index: number, name: string, value: string) => {
    setFormData((current) => {
      const currentSlides = Array.isArray(current.slides) ? [...current.slides as ContentItem[]] : [];
      const fieldValue = name === 'bullets' ? value.split('\n').map((bullet) => bullet.trim()).filter(Boolean) : value;
      currentSlides[index] = { ...currentSlides[index], [name]: fieldValue };
      return { ...current, slides: currentSlides };
    });
  };

  const addSlide = () => setFormData((current) => ({
    ...current,
    slides: [...(Array.isArray(current.slides) ? current.slides as ContentItem[] : []), { eyebrow: '', title: '', bullets: [], image: '' }],
  }));

  const removeSlide = (index: number) => setFormData((current) => ({
    ...current,
    slides: (Array.isArray(current.slides) ? current.slides as ContentItem[] : []).filter((_, slideIndex) => slideIndex !== index),
  }));

  const updateDetailStat = (index: number, name: string, value: string) => setFormData((current) => {
    const stats = Array.isArray(current.stats) ? [...current.stats as ContentItem[]] : [];
    stats[index] = { ...stats[index], [name]: value };
    return { ...current, stats };
  });
  const addDetailStat = () => setFormData((current) => ({ ...current, stats: [...(Array.isArray(current.stats) ? current.stats as ContentItem[] : []), { value: '', label: '' }] }));
  const removeDetailStat = (index: number) => setFormData((current) => ({ ...current, stats: (Array.isArray(current.stats) ? current.stats as ContentItem[] : []).filter((_, statIndex) => statIndex !== index) }));

  const updatePillar = (index: number, name: 'title' | 'description', value: string) => {
    setFormData((current) => {
      const currentPillars = Array.isArray(current.pillars) ? [...current.pillars as Array<{ title?: string; description?: string }>] : [];
      currentPillars[index] = { ...currentPillars[index], [name]: value };
      return { ...current, pillars: currentPillars };
    });
  };

  const addPillar = () => setFormData((current) => ({
    ...current,
    pillars: [...(Array.isArray(current.pillars) ? current.pillars as Array<{ title?: string; description?: string }> : []), { title: '', description: '' }],
  }));

  const removePillar = (index: number) => setFormData((current) => ({
    ...current,
    pillars: (Array.isArray(current.pillars) ? current.pillars as Array<{ title?: string; description?: string }> : []).filter((_, pillarIndex) => pillarIndex !== index),
  }));

  const updateProjectMetric = (index: number, name: string, value: string) => {
    setFormData((current) => {
      const metrics = Array.isArray(current.metrics) ? [...current.metrics as ContentItem[]] : [];
      metrics[index] = { ...metrics[index], [name]: value };
      return { ...current, metrics };
    });
  };

  const addProjectMetric = () => {
    setFormData((current) => {
      const metrics = Array.isArray(current.metrics) ? [...current.metrics as ContentItem[]] : [];
      const nextId = metrics.reduce((max, metric) => Math.max(max, Number(metric.id) || 0), 0) + 1;
      return { ...current, metrics: [...metrics, { id: nextId, value: '', label: '' }] };
    });
  };

  const removeProjectMetric = (index: number) => {
    setFormData((current) => ({
      ...current,
      metrics: (Array.isArray(current.metrics) ? current.metrics as ContentItem[] : []).filter((_, metricIndex) => metricIndex !== index),
    }));
  };

  const handleSave = async () => {
    if (!token) { toast.error('Your admin session has expired. Please sign in again.'); return; }
    setIsSaving(true);
    try {
      let dataToSave = formData;
      if (activeTab === 'subpage_manager') {
        dataToSave = { ...formData };
        for (const [draftKey, dataKey] of [['cardsJson', 'cards'], ['galleryJson', 'gallery'], ['metricsJson', 'metrics']]) {
          const parsed = JSON.parse(String(formData[draftKey] || '[]'));
          if (!Array.isArray(parsed)) throw new Error(`${dataKey} must be a JSON array.`);
          dataToSave[dataKey] = parsed;
          delete dataToSave[draftKey];
        }
      }
      const response = await fetch(`${API_BASE_URL}/content/${contentKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ data: dataToSave }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.message || `Could not save content (${response.status}).`);
      toast.success('Content updated successfully!');
      await fetchContent(activeTab);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save content.');
    } finally {
      setIsSaving(false);
    }
  };

  const renderField = (field: Field, value: unknown, onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void) => (
    <label key={field.name} className={labelClass}>
      {field.label}
      {field.multiline ? (
        <textarea rows={4} value={toText(value)} onChange={onChange} placeholder={field.placeholder} className={`${inputClass} resize-y`} />
      ) : (
        <input type={field.name === 'email' ? 'email' : 'text'} value={toText(value)} onChange={onChange} placeholder={field.placeholder} className={inputClass} />
      )}
    </label>
  );

  return (
    <section className="space-y-6 text-slate-900 admin-dark:text-slate-100">
      <header>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-red-700 admin-dark:text-red-400">Website CMS</p>
        <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Website Content Manager</h1>
        <p className="mt-1 text-sm text-slate-500 admin-dark:text-slate-400">Manage the content displayed across the public website.</p>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[250px_minmax(0,1fr)]">
        <nav aria-label="Content sections" className={`${panelClass} p-3`}>
          <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-wider text-slate-400">Sections</p>
          <div className="space-y-1">
            {sections.map(({ key, label, icon: Icon }) => (
              <button key={key} type="button" onClick={() => setActiveTab(key)} aria-current={activeTab === key ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${activeTab === key ? 'bg-red-50 text-red-800 admin-dark:bg-red-950/40 admin-dark:text-red-300' : 'text-slate-600 hover:bg-slate-50 admin-dark:text-slate-300 admin-dark:hover:bg-slate-800'}`}>
                <Icon className="h-4 w-4 shrink-0" /><span>{label}</span>
              </button>
            ))}
          </div>
        </nav>

        <article className={`${panelClass} min-w-0`}>
          <div className="border-b border-slate-200 p-5 admin-dark:border-slate-800 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-red-50 p-2.5 text-red-700 admin-dark:bg-red-950/50 admin-dark:text-red-300"><activeSection.icon className="h-5 w-5" /></span>
              <div><h2 className="font-bold">{activeSection.label}</h2><p className="mt-0.5 text-sm text-slate-500 admin-dark:text-slate-400">{activeSection.description}</p></div>
            </div>
          </div>

          {isLoading ? (
            <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-slate-500 admin-dark:text-slate-400"><LoaderCircle className="h-5 w-5 animate-spin" />Loading content…</div>
          ) : (
            <div className="space-y-6 p-5 sm:p-6">
              {loadError && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 admin-dark:border-amber-900 admin-dark:bg-amber-950/30 admin-dark:text-amber-200">Showing blank defaults because this section could not be loaded. You can retry by switching sections and back.</div>}
              {activeTab === 'subpage_manager' && (
                <label className={labelClass}>Nested page
                  <select value={selectedSubpageSlug} onChange={(event) => setSelectedSubpageSlug(event.target.value)} className={inputClass}>
                    {SUB_PAGES.map((subpage) => <option key={subpage.slug} value={subpage.slug}>{subpage.parentLabel} / {subpage.title}</option>)}
                  </select>
                </label>
              )}
              {activeTab === 'sector_details' && (
                <label className={labelClass}>Sector page
                  <select value={selectedDetailSlug} onChange={(event) => setSelectedDetailSlug(event.target.value)} className={inputClass}>
                    {sectorSlugs.map((sectorSlug) => <option key={sectorSlug} value={sectorSlug}>{sectorSlug.replaceAll('-', ' ')}</option>)}
                  </select>
                </label>
              )}
              <div className="grid gap-5 md:grid-cols-2">
                {(fields[activeTab] || []).map((field) => renderField(field, (field.name === 'introParagraphs' || field.name === 'paragraphs') && Array.isArray(formData[field.name]) ? (formData[field.name] as string[]).join('\n') : formData[field.name], (event) => {
                  const value = event.target.value;
                  updateField(field.name, field.name === 'introParagraphs' || field.name === 'paragraphs' ? value.split('\n').map((paragraph) => paragraph.trim()).filter(Boolean) : value);
                }))}
              </div>

              {(activeTab === 'services_section' || activeTab === 'projects_section' || activeTab === 'sectors_section' || activeTab === 'endorsements_section' || activeTab === 'project_stats_section') && (
                <section className="space-y-4 border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-bold">{activeTab === 'services_section' ? 'Service items' : activeTab === 'sectors_section' ? 'Sector cards' : activeTab === 'endorsements_section' ? 'Endorsement cards' : activeTab === 'project_stats_section' ? 'Statistics cards' : 'Project items'}</h3><p className="text-sm text-slate-500 admin-dark:text-slate-400">Add, edit, or remove entries.</p></div>
                    <button type="button" onClick={addItem} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><Plus className="h-4 w-4" />Add item</button>
                  </div>
                  {items.length === 0 && <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500 admin-dark:border-slate-700 admin-dark:text-slate-400">No items yet. Add one to get started.</div>}
                  {items.map((item, index) => (
                    <div key={`${String(item.id ?? 'item')}-${index}`} className="rounded-xl border border-slate-200 p-4 admin-dark:border-slate-700">
                      <div className="mb-4 flex items-center justify-between"><p className="text-sm font-bold text-slate-700 admin-dark:text-slate-200">Item {index + 1}</p><button type="button" onClick={() => removeItem(index)} aria-label={`Delete item ${index + 1}`} className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700 admin-dark:hover:bg-red-950/40 admin-dark:hover:text-red-300"><Trash2 className="h-4 w-4" /></button></div>
                      <div className="grid gap-4 md:grid-cols-2">{itemFields.map((field) => renderField(field, item[field.name], (event) => updateItem(index, field.name, event.target.value)))}</div>
                    </div>
                  ))}
                </section>
              )}

              {activeTab === 'client_logos_section' && (
                <section className="space-y-4 border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-bold">Client logo image URLs</h3><p className="text-sm text-slate-500 admin-dark:text-slate-400">Add one image URL per logo. The slider duplicates this list for the marquee.</p></div>
                    <button type="button" onClick={addItem} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><Plus className="h-4 w-4" />Add logo</button>
                  </div>
                  {items.map((logo, index) => (
                    <div key={`logo-${index}`} className="flex items-end gap-3">
                      {renderField({ name: `logo-${index}`, label: `Logo ${index + 1} URL`, placeholder: 'https://example.com/logo.png' }, logo, (event) => updateLogo(index, event.target.value))}
                      <button type="button" onClick={() => removeItem(index)} aria-label={`Delete logo ${index + 1}`} className="mb-0.5 rounded-lg p-3 text-slate-400 transition hover:bg-red-50 hover:text-red-700 admin-dark:hover:bg-red-950/40 admin-dark:hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                  {items.length === 0 && <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500 admin-dark:border-slate-700 admin-dark:text-slate-400">No logos yet. Add one to get started.</div>}
                </section>
              )}

              {activeTab === 'sector_details' && (
                <section className="space-y-4 border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-bold">Sector statistics</h3><p className="text-sm text-slate-500 admin-dark:text-slate-400">Edit the statistic cards shown on this page.</p></div>
                    <button type="button" onClick={addDetailStat} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><Plus className="h-4 w-4" />Add statistic</button>
                  </div>
                  {detailStats.map((stat, index) => (
                    <div key={`sector-stat-${index}`} className="grid gap-4 rounded-xl border border-slate-200 p-4 md:grid-cols-[1fr_2fr_auto] admin-dark:border-slate-700">
                      {renderField({ name: 'value', label: `Statistic ${index + 1} value` }, stat.value, (event) => updateDetailStat(index, 'value', event.target.value))}
                      {renderField({ name: 'label', label: 'Label' }, stat.label, (event) => updateDetailStat(index, 'label', event.target.value))}
                      <button type="button" onClick={() => removeDetailStat(index)} aria-label={`Delete statistic ${index + 1}`} className="mt-2 self-end rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700 admin-dark:hover:bg-red-950/40 admin-dark:hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                </section>
              )}

              {activeTab === 'advanced_services_section' && (
                <section className="space-y-4 border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-bold">Service slides</h3><p className="text-sm text-slate-500 admin-dark:text-slate-400">Edit each slide. Enter one bullet point per line.</p></div>
                    <button type="button" onClick={addSlide} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><Plus className="h-4 w-4" />Add slide</button>
                  </div>
                  {slides.length === 0 && <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500 admin-dark:border-slate-700 admin-dark:text-slate-400">No slides yet. Add one to get started.</div>}
                  {slides.map((slide, index) => (
                    <div key={`advanced-slide-${index}`} className="rounded-xl border border-slate-200 p-4 admin-dark:border-slate-700">
                      <div className="mb-4 flex items-center justify-between"><p className="text-sm font-bold text-slate-700 admin-dark:text-slate-200">Slide {index + 1}</p><button type="button" onClick={() => removeSlide(index)} aria-label={`Delete slide ${index + 1}`} className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700 admin-dark:hover:bg-red-950/40 admin-dark:hover:text-red-300"><Trash2 className="h-4 w-4" /></button></div>
                      <div className="grid gap-4 md:grid-cols-2">
                        {renderField({ name: 'eyebrow', label: 'Eyebrow' }, slide.eyebrow, (event) => updateSlide(index, 'eyebrow', event.target.value))}
                        {renderField({ name: 'title', label: 'Slide title' }, slide.title, (event) => updateSlide(index, 'title', event.target.value))}
                        {renderField({ name: 'image', label: 'Image URL', placeholder: 'https://example.com/image.jpg' }, slide.image, (event) => updateSlide(index, 'image', event.target.value))}
                        {renderField({ name: 'bullets', label: 'Bullet points (one per line)', multiline: true }, Array.isArray(slide.bullets) ? slide.bullets.join('\n') : '', (event) => updateSlide(index, 'bullets', event.target.value))}
                      </div>
                    </div>
                  ))}
                </section>
              )}

              {activeTab === 'about_section' && (
                <section className="space-y-4 border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-bold">Core values</h3><p className="text-sm text-slate-500 admin-dark:text-slate-400">Edit the title and description shown for each value.</p></div>
                    <button type="button" onClick={addPillar} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><Plus className="h-4 w-4" />Add value</button>
                  </div>
                  {pillars.map((pillar, index) => (
                    <div key={`pillar-${index}`} className="rounded-xl border border-slate-200 p-4 admin-dark:border-slate-700">
                      <div className="mb-3 flex items-center justify-between"><p className="text-sm font-bold text-slate-700 admin-dark:text-slate-200">Value {index + 1}</p><button type="button" onClick={() => removePillar(index)} aria-label={`Delete value ${index + 1}`} className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700 admin-dark:hover:bg-red-950/40 admin-dark:hover:text-red-300"><Trash2 className="h-4 w-4" /></button></div>
                      <div className="grid gap-4 md:grid-cols-2">
                        {renderField({ name: 'title', label: 'Title' }, pillar.title, (event) => updatePillar(index, 'title', event.target.value))}
                        {renderField({ name: 'description', label: 'Description', multiline: true }, pillar.description, (event) => updatePillar(index, 'description', event.target.value))}
                      </div>
                    </div>
                  ))}
                </section>
              )}

              {activeTab === 'projects_section' && (
                <section className="space-y-4 border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h3 className="font-bold">Project impact metrics</h3><p className="text-sm text-slate-500 admin-dark:text-slate-400">Manage the values shown above the project cards.</p></div>
                    <button type="button" onClick={addProjectMetric} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 admin-dark:border-slate-700 admin-dark:bg-slate-800 admin-dark:text-slate-200 admin-dark:hover:bg-slate-700"><Plus className="h-4 w-4" />Add metric</button>
                  </div>
                  {projectMetrics.map((metric, index) => (
                    <div key={`${String(metric.id ?? 'metric')}-${index}`} className="rounded-xl border border-slate-200 p-4 admin-dark:border-slate-700">
                      <div className="mb-3 flex items-center justify-between"><p className="text-sm font-bold text-slate-700 admin-dark:text-slate-200">Metric {index + 1}</p><button type="button" onClick={() => removeProjectMetric(index)} aria-label={`Delete metric ${index + 1}`} className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700 admin-dark:hover:bg-red-950/40 admin-dark:hover:text-red-300"><Trash2 className="h-4 w-4" /></button></div>
                      <div className="grid gap-4 md:grid-cols-2">
                        {renderField({ name: 'value', label: 'Value' }, metric.value, (event) => updateProjectMetric(index, 'value', event.target.value))}
                        {renderField({ name: 'label', label: 'Label' }, metric.label, (event) => updateProjectMetric(index, 'label', event.target.value))}
                      </div>
                    </div>
                  ))}
                </section>
              )}

              <div className="flex justify-end border-t border-slate-200 pt-5 admin-dark:border-slate-800">
                <button type="button" onClick={handleSave} disabled={isSaving} className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"><Save className="h-4 w-4" />{isSaving ? 'Saving…' : 'Save Changes'}</button>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
