import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { BUDGET_OPTIONS, SERVICE_DROPDOWN_OPTIONS } from '../data/defaults';
import { logAnalyticsEvent, submitProjectInquiry } from '../lib/portfolioService';
import { SeoHead } from '../components/SeoHead';
import type { BudgetOption, ServiceDropdownValue } from '../types/portfolio';

const COOLDOWN_MS = 15000;

export function ContactPage() {
  const { settings } = usePortfolio();
  const [searchParams] = useSearchParams();

  const initialServiceParam = searchParams.get('service');
  const matchedService = SERVICE_DROPDOWN_OPTIONS.find(
    (opt) => opt.toLowerCase() === (initialServiceParam ?? '').toLowerCase()
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceRequired, setServiceRequired] = useState<ServiceDropdownValue>(
    matchedService ?? 'Full Stack Web Development'
  );
  const [projectDescription, setProjectDescription] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState<BudgetOption>("Let's Discuss");
  const [expectedTimeline, setExpectedTimeline] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState(''); // Honeypot spam protection

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successId, setSuccessId] = useState('');
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  useEffect(() => {
    if (matchedService) {
      setServiceRequired(matchedService);
    }
  }, [matchedService]);

  const validate = (): string => {
    if (fullName.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (phone.trim() && phone.trim().length > 30) {
      return 'Please keep the phone number under 30 characters.';
    }
    if (projectDescription.trim().length < 15) {
      return 'Please share a brief project description (at least 15 characters).';
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Silent honeypot check against automated bots
    if (websiteTrap.trim().length > 0) {
      setSuccessId('received');
      return;
    }

    if (Date.now() - lastSubmittedAt < COOLDOWN_MS) {
      setErrorMsg('Please wait a few seconds before sending another inquiry.');
      return;
    }

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitProjectInquiry({
        fullName,
        email,
        phone,
        company,
        serviceRequired,
        projectDescription,
        estimatedBudget,
        expectedTimeline,
        additionalRequirements,
      });
      setSuccessId(id);
      setLastSubmittedAt(Date.now());
      setFullName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setProjectDescription('');
      setExpectedTimeline('');
      setAdditionalRequirements('');
    } catch {
      setErrorMsg(
        'Could not submit your inquiry right now. Please try again or reach out directly via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello Saurabh, I'd like to discuss a freelance project (${serviceRequired}).`
  )}`;

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563EB] dark:focus:border-[#60A5FA] focus:outline-none transition-colors';

  return (
    <>
      <SeoHead
        title="Start a Project – Contact Saurabh Tiwari"
        description="Submit a freelance project inquiry for Full Stack Web Development, Java Spring Boot backends, React.js frontends, or custom business software."
      />

      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            Project Inquiry
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Tell Me About Your Project
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Share your requirements, estimated budget, and preferred timeline. Every inquiry is stored securely and reviewed directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            {successId ? (
              <div className="rounded-xl border border-emerald-300 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/20 p-8 sm:p-10">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-4" />
                <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                  Inquiry Received
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  Thank you for reaching out. Your project details have been saved securely, and I will review them and get back to you via email.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSuccessId('')}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white hover:bg-white dark:hover:bg-slate-900 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Follow Up on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 sm:p-8 space-y-6"
              >
                {/* Honeypot hidden from human users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_url">Website</label>
                  <input
                    id="website_url"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteTrap}
                    onChange={(e) => setWebsiteTrap(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-300 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-800 dark:text-rose-200"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Phone Number <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Company / Business Name{' '}
                      <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Startup or organization"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Service Required <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      value={serviceRequired}
                      onChange={(e) =>
                        setServiceRequired(e.target.value as ServiceDropdownValue)
                      }
                      className={inputClass}
                    >
                      {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="estimatedBudget"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Estimated Budget <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="estimatedBudget"
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(e.target.value as BudgetOption)}
                      className={inputClass}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="expectedTimeline"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Expected Timeline
                  </label>
                  <input
                    id="expectedTimeline"
                    type="text"
                    maxLength={100}
                    value={expectedTimeline}
                    onChange={(e) => setExpectedTimeline(e.target.value)}
                    placeholder="e.g., 3–4 weeks, Flexible, Specific launch date"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Project Description <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="projectDescription"
                    required
                    rows={5}
                    maxLength={3000}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Describe your goals, key features, user roles, or existing issues..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Additional Requirements{' '}
                    <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    maxLength={1500}
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    placeholder="Reference links, hosting preferences, or integrations..."
                    className={inputClass}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    No spam. Your contact info is kept strictly private.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 space-y-5">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-1">
                  Direct Channels
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {settings.availabilityStatus}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#131926] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {settings.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#131926] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white tabular-nums">
                      {settings.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => logAnalyticsEvent('whatsapp_click', '/contact').catch(() => {})}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Message on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 space-y-3">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Developer Profiles
              </h2>
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1.5 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={settings.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#60A5FA] py-1.5 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
