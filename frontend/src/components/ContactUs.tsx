import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  LucideMailCheck,
  Share2,
  CheckCircle2,
  MessageCircleReplyIcon,
  Building
} from 'lucide-react';
import { FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import { useContent } from '../hooks/useContent';

interface ContactContent {
  phone?: string;
  email?: string;
  address?: string;
  contactTag?: string;
  title?: string;
  subtitle?: string;
  sendMessage?: string;
  formSubtitle?: string;
  fullName?: string;
  namePlaceholder?: string;
  emailAddress?: string;
  emailPlaceholder?: string;
  department?: string;
  subject?: string;
  subjectPlaceholder?: string;
  message?: string;
  messagePlaceholder?: string;
  sendMessageBtn?: string;
  messageSent?: string;
  messageSentDesc?: string;
  visitUs?: string;
  callUs?: string;
  emailUs?: string;
  workingHours?: string;
  followUs?: string;
  responseTime?: string;
  within24Hours?: string;
  confidentialityNote?: string;
  submittingText?: string;
}

export const ContactUs: React.FC = () => {
  const { t } = useLanguage();
  const { data: contactContent } = useContent<ContactContent>('contact_info', {});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'General',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(''); // ✅ Added for error handling

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg(''); // Clear error when user types
  };

  // ✅ UPDATED: Now connects to real backend API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('http://localhost:4000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Backend se validation error aaye to handle karein
        throw new Error(data.message || data.errors?.join(', ') || 'Failed to submit inquiry');
      }

      // ✅ Success
      console.log('✅ Contact saved to backend:', data);
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form after 4 seconds (same as your original code)
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          department: 'General',
          subject: '',
          message: '',
        });
      }, 4000);
    } catch (error: any) {
      console.error('❌ Contact submission error:', error);
      setIsSubmitting(false);
      setErrorMsg(error.message || 'Something went wrong. Please try again.');
    }
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-5 w-5 text-red-500" />,
      labelKey: 'visitUs',
      contentKey: 'visitUs',
      value: contactContent.address || 'NESPAK House, 1-C, Block-N, Model Town Extension, Lahore, Pakistan',
      link: null,
    },
    {
      icon: <Phone className="h-5 w-5 text-red-500" />,
      labelKey: 'callUs',
      contentKey: 'callUs',
      value: contactContent.phone || '+92 42 99231950 / +92 42 99090000',
      link: `tel:${(contactContent.phone || '+92 42 99231950').replace(/[^+\d]/g, '')}`,
    },
    {
      icon: <Mail className="h-5 w-5 text-red-500" />,
      labelKey: 'emailUs',
      contentKey: 'emailUs',
      value: contactContent.email || 'info@nespak.com.pk / consultancy@nespak.com.pk',
      link: `mailto:${(contactContent.email || 'info@nespak.com.pk').split(/[\s/;,]+/)[0]}`,
    },
    {
      icon: <Clock className="h-5 w-5 text-red-500" />,
      labelKey: 'workingHours',
      contentKey: 'workingHours',
      value: contactContent.workingHours || 'Mon - Fri: 9:00 AM - 5:00 PM (PKT)',
      link: null,
    },
  ];

  const socials = [
    { icon: <FaLinkedin className="h-4 w-4" />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <FaXTwitter className="h-4 w-4" />, href: 'https://twitter.com', label: 'X (Twitter)' },
    { icon: <FaInstagram className="h-4 w-4" />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <Share2 className="h-4 w-4" />, href: '#', label: 'Share Portal' },
  ];

  const departments = [
    { value: 'General', labelKey: 'deptGeneral' },
    { value: 'Engineering', labelKey: 'deptEngineering' },
    { value: 'Energy', labelKey: 'deptEnergy' },
    { value: 'Water', labelKey: 'deptWater' },
    { value: 'Urban', labelKey: 'deptUrban' },
    { value: 'Careers', labelKey: 'deptCareers' },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact and Consultation"
      className="relative w-full pt-3 sm:pt-4 lg:pt-5 pb-5 sm:pb-6 lg:pb-7 bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600/50 to-transparent dark:via-red-500/40"></div>

      {/* Background Engineering Headquarters & Modern Architecture Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-15 pointer-events-none transition-opacity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900 dark:from-slate-950 dark:via-slate-950/92 dark:to-slate-950"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-6 max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-red-600"></div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              {contactContent.contactTag || t('contactTag')}
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
            {contactContent.title || t('contactTitle')}
          </h2>

          <p className="mt-2 text-sm sm:text-base text-slate-400">
            {contactContent.subtitle || t('contactSubtitle')}
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3.5">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-slate-950/80 p-4 backdrop-blur-md transition-all hover:border-red-500/40 hover:-translate-y-0.5"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-600/10 border border-red-500/20 text-red-500">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-red-400 mb-0.5">
                      {contactContent[item.contentKey as keyof ContactContent] || t(item.labelKey)}
                    </p>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-xs sm:text-sm font-medium text-slate-200 break-words">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Response Time Guarantee & Social Links */}
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs text-slate-300 mb-3">
                <MessageCircleReplyIcon className="h-4 w-4 text-amber-400 flex-shrink-0" />
                <span className="font-semibold">{contactContent.responseTime || t('responseTime')}</span>
                <span className="text-red-400 font-bold">{contactContent.within24Hours || t('within24Hours')}</span>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  {contactContent.followUs || t('followUs')}
                </span>
                <div className="flex items-center gap-2">
                  {socials.map((s, idx) => (
                    <a
                      key={idx}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:border-red-500 hover:bg-red-600 hover:text-white transition-all"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-950/90 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>

              <div className="mb-6 flex items-center gap-2.5 border-b border-white/10 pb-4">
                <Building className="h-5 w-5 text-red-500" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold uppercase text-white">
                    {contactContent.sendMessage || t('sendMessage')}
                  </h3>
                  <p className="text-xs text-slate-400">{contactContent.formSubtitle || t('formSubtitle')}</p>
                </div>
              </div>

              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-300">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600/20 text-red-500 border border-red-500/30 mb-4 animate-bounce">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {contactContent.messageSent || t('messageSent')}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
                    {contactContent.messageSentDesc || t('messageSentDesc')}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                        {contactContent.fullName || t('fullName')} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder={contactContent.namePlaceholder || t('namePlaceholder')}
                        className="w-full rounded-lg border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-red-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                        {contactContent.emailAddress || t('emailAddress')} *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder={contactContent.emailPlaceholder || t('emailPlaceholder')}
                        className="w-full rounded-lg border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-red-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Department & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                        {contactContent.department || t('department')}
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-white/10 bg-slate-900 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-red-500 focus:outline-none transition-colors cursor-pointer"
                      >
                        {departments.map((dept) => (
                          <option key={dept.value} value={dept.value} className="bg-slate-900 text-white">
                            {t(dept.labelKey)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                        {contactContent.subject || t('subject')} *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder={contactContent.subjectPlaceholder || t('subjectPlaceholder')}
                        className="w-full rounded-lg border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-red-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      {contactContent.message || t('message')} *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder={contactContent.messagePlaceholder || t('messagePlaceholder')}
                      className="w-full rounded-lg border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-red-500 focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* ✅ NEW: Error Message Display */}
                  {errorMsg && (
                    <div className="rounded-lg border border-red-500/30 bg-red-600/10 px-4 py-2.5 text-xs text-red-400">
                      {errorMsg}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-slate-500">
                      {contactContent.confidentialityNote || '* All fields handled confidentially'}
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 rounded-lg bg-red-700 hover:bg-red-600 px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-50"
                    >
                      <span>{isSubmitting ? (contactContent.submittingText || 'Transmitting...') : (contactContent.sendMessageBtn || t('sendMessageBtn'))}</span>
                      <LucideMailCheck className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
