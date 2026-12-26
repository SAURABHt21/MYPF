import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Database,
  Inbox,
  Layers,
  LogOut,
  MessageSquareQuote,
  Plus,
  RefreshCw,
  Settings,
  ShieldAlert,
  Trash2,
  FolderGit2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  DEFAULT_SITE_SETTINGS,
  INQUIRY_STATUS_OPTIONS,
  SERVICE_DROPDOWN_OPTIONS,
} from '../data/defaults';
import {
  createTestimonial,
  deleteInquiry,
  fetchAllInquiries,
  fetchAllTestimonialsAdmin,
  fetchAnalyticsEvents,
  removeProject,
  removeService,
  removeTestimonial,
  saveProject,
  saveService,
  saveSiteSettings,
  seedInitialPortfolioContent,
  updateInquiryStatus,
  updateTestimonial,
} from '../lib/portfolioService';
import { SeoHead } from '../components/SeoHead';
import { ADMIN_EMAIL } from '../lib/firebase';
import type {
  AnalyticsEventItem,
  AvailabilityStatus,
  InquiryItem,
  InquiryStatus,
  PreviewType,
  ProjectItem,
  ProjectStatus,
  ServiceDropdownValue,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from '../types/portfolio';

type AdminTab = 'inquiries' | 'projects' | 'services' | 'testimonials' | 'settings' | 'analytics';

export function AdminPage() {
  const {
    user,
    authReady,
    isAdmin,
    signIn,
    signOutUser,
    settings,
    projects,
    services,
    refreshPublicContent,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [adminTestimonials, setAdminTestimonials] = useState<TestimonialItem[]>([]);
  const [analyticsEvents, setAnalyticsEvents] = useState<AnalyticsEventItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Settings draft
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  // Selected inquiry for notes/status update
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(null);
  const [inquiryStatusDraft, setInquiryStatusDraft] = useState<InquiryStatus>('New');
  const [inquiryNotesDraft, setInquiryNotesDraft] = useState('');

  // Project editor state
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [techDraft, setTechDraft] = useState('');
  const [featuresDraft, setFeaturesDraft] = useState('');

  // Service editor state
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [deliverablesDraft, setDeliverablesDraft] = useState('');

  // Testimonial editor state
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<TestimonialItem> | null>(null);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setBusy(true);
    setErrorMessage('');
    try {
      const [inq, testList, events] = await Promise.all([
        fetchAllInquiries(),
        fetchAllTestimonialsAdmin(),
        fetchAnalyticsEvents(),
      ]);
      setInquiries(inq);
      setAdminTestimonials(testList);
      setAnalyticsEvents(events);
    } catch {
      setErrorMessage('Could not load admin data. Ensure Firestore rules are deployed and your account is verified.');
    } finally {
      setBusy(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin, loadAdminData]);

  const flash = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleSeed = async () => {
    setBusy(true);
    setErrorMessage('');
    try {
      await seedInitialPortfolioContent();
      await refreshPublicContent();
      flash('Default portfolio projects, services, and settings synced to Firestore.');
    } catch {
      setErrorMessage('Failed to seed initial content.');
    } finally {
      setBusy(false);
    }
  };

  const handleSelectInquiry = (inq: InquiryItem) => {
    setSelectedInquiryId(inq.id);
    setInquiryStatusDraft(inq.status);
    setInquiryNotesDraft(inq.adminNotes);
  };

  const handleUpdateInquiry = async () => {
    if (!selectedInquiryId) return;
    setBusy(true);
    setErrorMessage('');
    try {
      await updateInquiryStatus(selectedInquiryId, inquiryStatusDraft, inquiryNotesDraft);
      await loadAdminData();
      flash('Inquiry status and notes updated.');
    } catch {
      setErrorMessage('Unable to update inquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setBusy(true);
    setErrorMessage('');
    try {
      await deleteInquiry(id);
      if (selectedInquiryId === id) setSelectedInquiryId(null);
      await loadAdminData();
      flash('Inquiry deleted.');
    } catch {
      setErrorMessage('Unable to delete inquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject?.slug) return;
    setBusy(true);
    setErrorMessage('');
    try {
      await saveProject({
        id: editingProject.id || editingProject.slug,
        slug: editingProject.slug,
        title: editingProject.title,
        shortDescription: editingProject.shortDescription || 'Project summary description.',
        fullDescription: editingProject.fullDescription || editingProject.shortDescription || 'Detailed project overview.',
        status: (editingProject.status as ProjectStatus) || 'Completed',
        category: editingProject.category || 'Web Application',
        featured: Boolean(editingProject.featured),
        imageUrl: editingProject.imageUrl || '',
        previewType: (editingProject.previewType as PreviewType) || 'custom',
        techStack: techDraft
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        features: featuresDraft
          .split('\n')
          .map((f) => f.trim())
          .filter(Boolean),
        githubUrl: editingProject.githubUrl || '',
        liveDemoUrl: editingProject.liveDemoUrl || '',
        displayOrder: Number(editingProject.displayOrder ?? projects.length + 1),
      });
      setEditingProject(null);
      await refreshPublicContent();
      flash('Project saved.');
    } catch {
      setErrorMessage('Failed to save project. Verify slug uses lowercase letters/numbers/hyphens.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setBusy(true);
    setErrorMessage('');
    try {
      await removeProject(id);
      await refreshPublicContent();
      flash('Project removed.');
    } catch {
      setErrorMessage('Unable to remove project.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService?.title || !editingService?.slug) return;
    setBusy(true);
    setErrorMessage('');
    try {
      await saveService({
        id: editingService.id || editingService.slug,
        slug: editingService.slug,
        title: editingService.title,
        summary: editingService.summary || 'Service description summary.',
        inquiryValue: (editingService.inquiryValue as ServiceDropdownValue) || 'Other',
        iconKey: editingService.iconKey || 'layers',
        deliverables: deliverablesDraft
          .split('\n')
          .map((d) => d.trim())
          .filter(Boolean),
        displayOrder: Number(editingService.displayOrder ?? services.length + 1),
        active: editingService.active ?? true,
      });
      setEditingService(null);
      await refreshPublicContent();
      flash('Service saved.');
    } catch {
      setErrorMessage('Failed to save service.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    setBusy(true);
    setErrorMessage('');
    try {
      await removeService(id);
      await refreshPublicContent();
      flash('Service removed.');
    } catch {
      setErrorMessage('Unable to remove service.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial?.clientName || !editingTestimonial?.quote) return;
    setBusy(true);
    setErrorMessage('');
    try {
      if (editingTestimonial.id) {
        await updateTestimonial({
          id: editingTestimonial.id,
          clientName: editingTestimonial.clientName,
          clientRole: editingTestimonial.clientRole || '',
          company: editingTestimonial.company || '',
          quote: editingTestimonial.quote,
          projectContext: editingTestimonial.projectContext || '',
          approved: Boolean(editingTestimonial.approved),
        });
      } else {
        await createTestimonial({
          clientName: editingTestimonial.clientName,
          clientRole: editingTestimonial.clientRole || '',
          company: editingTestimonial.company || '',
          quote: editingTestimonial.quote,
          projectContext: editingTestimonial.projectContext || '',
          approved: Boolean(editingTestimonial.approved ?? true),
        });
      }
      setEditingTestimonial(null);
      await loadAdminData();
      await refreshPublicContent();
      flash('Testimonial saved.');
    } catch {
      setErrorMessage('Failed to save testimonial.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    setBusy(true);
    setErrorMessage('');
    try {
      await removeTestimonial(id);
      await loadAdminData();
      await refreshPublicContent();
      flash('Testimonial removed.');
    } catch {
      setErrorMessage('Unable to remove testimonial.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMessage('');
    try {
      await saveSiteSettings({
        availabilityStatus: settingsDraft.availabilityStatus,
        availabilityNote: settingsDraft.availabilityNote,
        resumeUrl: settingsDraft.resumeUrl,
        email: settingsDraft.email,
        phone: settingsDraft.phone,
        linkedinUrl: settingsDraft.linkedinUrl,
        githubUrl: settingsDraft.githubUrl,
        whatsappNumber: settingsDraft.whatsappNumber,
      });
      await refreshPublicContent();
      flash('Site settings and availability updated.');
    } catch {
      setErrorMessage('Failed to save settings.');
    } finally {
      setBusy(false);
    }
  };

  const analyticsSummary = useMemo(() => {
    const pageViews = analyticsEvents.filter((e) => e.eventType === 'page_view');
    const inquiriesSent = analyticsEvents.filter((e) => e.eventType === 'inquiry_submit').length;
    const resumeDownloads = analyticsEvents.filter((e) => e.eventType === 'resume_download').length;
    const whatsappClicks = analyticsEvents.filter((e) => e.eventType === 'whatsapp_click').length;
    const byPath: Record<string, number> = {};
    for (const ev of pageViews) {
      byPath[ev.path] = (byPath[ev.path] || 0) + 1;
    }
    const topPaths = Object.entries(byPath)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    return { totalViews: pageViews.length, inquiriesSent, resumeDownloads, whatsappClicks, topPaths };
  }, [analyticsEvents]);

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-[#2563EB] focus:outline-none';

  if (!authReady) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center text-sm text-slate-500">
        Verifying session...
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <SeoHead title="Admin Portal – Saurabh Tiwari" description="Owner portal sign-in." />
        <section className="max-w-md mx-auto px-6 py-24">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Admin Portal
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Sign in with the verified owner Google account to manage project inquiries, portfolio content, availability status, and analytics.
            </p>
            <button
              type="button"
              onClick={() => signIn()}
              className="w-full px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors"
            >
              Sign in with Google
            </button>
          </div>
        </section>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <SeoHead title="Access Restricted – Admin Portal" description="Owner access required." />
        <section className="max-w-md mx-auto px-6 py-24">
          <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#0D1119] p-8 text-center">
            <ShieldAlert className="w-8 h-8 text-rose-500 mx-auto mb-3" />
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
              Access Restricted
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              Signed in as <span className="font-medium text-slate-900 dark:text-white">{user.email}</span>. Only the verified owner account ({ADMIN_EMAIL}) can access this dashboard.
            </p>
            <button
              type="button"
              onClick={() => signOutUser()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </section>
      </>
    );
  }

  const tabs: { key: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
    { key: 'projects', label: `Projects (${projects.length})`, icon: FolderGit2 },
    { key: 'services', label: `Services (${services.length})`, icon: Layers },
    { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { key: 'settings', label: 'Settings', icon: Settings },
    { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const selectedInquiry = inquiries.find((i) => i.id === selectedInquiryId) || null;

  return (
    <>
      <SeoHead title="Admin Dashboard – Saurabh Tiwari" description="Portfolio management console." />

      <section className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800 mb-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Owner Dashboard
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Signed in as {user.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSeed}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              <Database className="w-3.5 h-3.5" />
              Sync Defaults to DB
            </button>
            <button
              type="button"
              onClick={loadAdminData}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => signOutUser()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {statusMessage && (
          <div className="mb-6 rounded-lg border border-emerald-300 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">
            {statusMessage}
          </div>
        )}
        {errorMessage && (
          <div className="mb-6 rounded-lg border border-rose-300 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-2.5 text-sm text-rose-800 dark:text-rose-200">
            {errorMessage}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#0D1119] border border-slate-200 dark:border-slate-800 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab: Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-3">
              {inquiries.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
                  No project inquiries submitted yet.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <button
                    key={inq.id}
                    type="button"
                    onClick={() => handleSelectInquiry(inq)}
                    className={`w-full text-left rounded-xl border p-4 transition-colors ${
                      selectedInquiryId === inq.id
                        ? 'border-[#2563EB] bg-blue-50/40 dark:bg-blue-950/20'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-medium text-sm text-slate-900 dark:text-white truncate">
                        {inq.fullName}
                      </span>
                      <span className="text-xs text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap">
                        {inq.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {inq.serviceRequired} · {inq.estimatedBudget}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-2">
                      {inq.projectDescription}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="lg:col-span-6">
              {selectedInquiry ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {selectedInquiry.fullName}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {selectedInquiry.email}
                        {selectedInquiry.phone ? ` · ${selectedInquiry.phone}` : ''}
                      </p>
                      {selectedInquiry.company && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {selectedInquiry.company}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                      aria-label="Delete inquiry"
                      className="text-slate-400 hover:text-rose-500 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-sm space-y-2 text-slate-700 dark:text-slate-300">
                    <p><span className="text-slate-500">Service:</span> {selectedInquiry.serviceRequired}</p>
                    <p><span className="text-slate-500">Budget:</span> {selectedInquiry.estimatedBudget}</p>
                    <p><span className="text-slate-500">Timeline:</span> {selectedInquiry.expectedTimeline || 'Not specified'}</p>
                    <div className="pt-2">
                      <p className="text-xs text-slate-500 mb-1">Description</p>
                      <p className="text-sm whitespace-pre-line">{selectedInquiry.projectDescription}</p>
                    </div>
                    {selectedInquiry.additionalRequirements && (
                      <div className="pt-2">
                        <p className="text-xs text-slate-500 mb-1">Additional Requirements</p>
                        <p className="text-sm whitespace-pre-line">{selectedInquiry.additionalRequirements}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                        Status
                      </label>
                      <select
                        value={inquiryStatusDraft}
                        onChange={(e) => setInquiryStatusDraft(e.target.value as InquiryStatus)}
                        className={inputClass}
                      >
                        {INQUIRY_STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                        Internal Notes
                      </label>
                      <textarea
                        rows={3}
                        value={inquiryNotesDraft}
                        onChange={(e) => setInquiryNotesDraft(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleUpdateInquiry}
                      className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium"
                    >
                      Save Inquiry Update
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
                  Select an inquiry to view details, update status, or record notes.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab: Projects */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setEditingProject({
                    title: '',
                    slug: '',
                    category: 'Web Application',
                    status: 'Developing',
                    shortDescription: '',
                    fullDescription: '',
                    githubUrl: '',
                    liveDemoUrl: '',
                    imageUrl: '',
                    previewType: 'custom',
                    displayOrder: projects.length + 1,
                    featured: false,
                  });
                  setTechDraft('');
                  setFeaturesDraft('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>

            {editingProject && (
              <form
                onSubmit={handleSaveProject}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {editingProject.id ? 'Edit Project' : 'New Project'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Title"
                    value={editingProject.title || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    required
                    placeholder="slug-lowercase-only"
                    value={editingProject.slug || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    placeholder="Category"
                    value={editingProject.category || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    value={editingProject.status || 'Completed'}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, status: e.target.value as ProjectStatus })
                    }
                    className={inputClass}
                  >
                    <option value="Developing">Developing</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <input
                    placeholder="GitHub URL (optional)"
                    value={editingProject.githubUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    placeholder="Live Demo URL (optional)"
                    value={editingProject.liveDemoUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, liveDemoUrl: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    placeholder="Image URL (/src/assets/... or https://...)"
                    value={editingProject.imageUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="number"
                    placeholder="Display Order"
                    value={editingProject.displayOrder ?? 1}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, displayOrder: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Short description (min 10 chars)"
                  value={editingProject.shortDescription || ''}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, shortDescription: e.target.value })
                  }
                  className={inputClass}
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Full description"
                  value={editingProject.fullDescription || ''}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, fullDescription: e.target.value })
                  }
                  className={inputClass}
                />
                <input
                  placeholder="Tech stack (comma-separated)"
                  value={techDraft}
                  onChange={(e) => setTechDraft(e.target.value)}
                  className={inputClass}
                />
                <textarea
                  rows={3}
                  placeholder="Features (one per line)"
                  value={featuresDraft}
                  onChange={(e) => setFeaturesDraft(e.target.value)}
                  className={inputClass}
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium"
                  >
                    Save Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500 mb-1">
                      {p.category} · {p.status}
                    </p>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                      {p.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(p);
                        setTechDraft(p.techStack.join(', '));
                        setFeaturesDraft(p.features.join('\n'));
                      }}
                      className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                    >
                      Edit / Update Links
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(p.id)}
                      className="text-xs text-rose-600 dark:text-rose-400 hover:underline ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Services */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setEditingService({
                    title: '',
                    slug: '',
                    summary: '',
                    inquiryValue: 'Full Stack Web Development',
                    iconKey: 'layers',
                    displayOrder: services.length + 1,
                    active: true,
                  });
                  setDeliverablesDraft('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>

            {editingService && (
              <form
                onSubmit={handleSaveService}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Service Title"
                    value={editingService.title || ''}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className={inputClass}
                  />
                  <input
                    required
                    placeholder="slug-lowercase"
                    value={editingService.slug || ''}
                    onChange={(e) => setEditingService({ ...editingService, slug: e.target.value })}
                    className={inputClass}
                  />
                  <select
                    value={editingService.inquiryValue || 'Other'}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        inquiryValue: e.target.value as ServiceDropdownValue,
                      })
                    }
                    className={inputClass}
                  >
                    {SERVICE_DROPDOWN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Order"
                    value={editingService.displayOrder ?? 1}
                    onChange={(e) =>
                      setEditingService({ ...editingService, displayOrder: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Summary"
                  value={editingService.summary || ''}
                  onChange={(e) => setEditingService({ ...editingService, summary: e.target.value })}
                  className={inputClass}
                />
                <textarea
                  rows={4}
                  placeholder="Deliverables (one per line)"
                  value={deliverablesDraft}
                  onChange={(e) => setDeliverablesDraft(e.target.value)}
                  className={inputClass}
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium"
                  >
                    Save Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {s.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {s.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingService(s);
                        setDeliverablesDraft(s.deliverables.join('\n'));
                      }}
                      className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(s.id)}
                      className="text-xs text-rose-600 dark:text-rose-400 hover:underline ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Testimonials */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Only add genuine client feedback received from completed collaborations.
              </p>
              <button
                type="button"
                onClick={() =>
                  setEditingTestimonial({
                    clientName: '',
                    clientRole: '',
                    company: '',
                    quote: '',
                    projectContext: '',
                    approved: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Testimonial
              </button>
            </div>

            {editingTestimonial && (
              <form
                onSubmit={handleSaveTestimonial}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Client Name"
                    value={editingTestimonial.clientName || ''}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, clientName: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    placeholder="Role / Title"
                    value={editingTestimonial.clientRole || ''}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, clientRole: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    placeholder="Company / Organization"
                    value={editingTestimonial.company || ''}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, company: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    placeholder="Project Context"
                    value={editingTestimonial.projectContext || ''}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, projectContext: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Verified client quote"
                  value={editingTestimonial.quote || ''}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })
                  }
                  className={inputClass}
                />
                <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={Boolean(editingTestimonial.approved)}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, approved: e.target.checked })
                    }
                  />
                  Approved for public display
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium"
                  >
                    Save Testimonial
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {adminTestimonials.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
                No testimonials published yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adminTestimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5 space-y-3"
                  >
                    <p className="text-sm text-slate-700 dark:text-slate-300">&ldquo;{t.quote}&rdquo;</p>
                    <div className="text-xs text-slate-500">
                      {t.clientName} · {t.approved ? 'Published' : 'Hidden'}
                    </div>
                    <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setEditingTestimonial(t)}
                        className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTestimonial(t.id)}
                        className="text-xs text-rose-500 ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Settings */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 sm:p-8 space-y-5"
          >
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Availability Status
              </label>
              <select
                value={settingsDraft.availabilityStatus}
                onChange={(e) =>
                  setSettingsDraft({
                    ...settingsDraft,
                    availabilityStatus: e.target.value as AvailabilityStatus,
                  })
                }
                className={inputClass}
              >
                <option value="Available for Freelance Projects">Available for Freelance Projects</option>
                <option value="Limited Availability">Limited Availability</option>
                <option value="Currently Booked">Currently Booked</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Availability Note
              </label>
              <input
                type="text"
                maxLength={240}
                value={settingsDraft.availabilityNote}
                onChange={(e) =>
                  setSettingsDraft({ ...settingsDraft, availabilityNote: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Resume PDF URL (optional)
              </label>
              <input
                type="text"
                placeholder="https://... or /resume.pdf"
                value={settingsDraft.resumeUrl}
                onChange={(e) =>
                  setSettingsDraft({ ...settingsDraft, resumeUrl: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Public Email
                </label>
                <input
                  type="email"
                  value={settingsDraft.email}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, email: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={settingsDraft.phone}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, phone: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  WhatsApp Digits (country code + number)
                </label>
                <input
                  type="text"
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  value={settingsDraft.linkedinUrl}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, linkedinUrl: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  GitHub URL
                </label>
                <input
                  type="text"
                  value={settingsDraft.githubUrl}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, githubUrl: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium"
            >
              Save Settings
            </button>
          </form>
        )}

        {/* Tab: Basic Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5">
                <p className="text-xs text-slate-500 mb-1">Recorded Page Views</p>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {analyticsSummary.totalViews}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5">
                <p className="text-xs text-slate-500 mb-1">Inquiries Submitted</p>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {analyticsSummary.inquiriesSent}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5">
                <p className="text-xs text-slate-500 mb-1">Resume Clicks</p>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {analyticsSummary.resumeDownloads}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5">
                <p className="text-xs text-slate-500 mb-1">WhatsApp Clicks</p>
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {analyticsSummary.whatsappClicks}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-4">
                Top Visited Routes
              </h2>
              {analyticsSummary.topPaths.length === 0 ? (
                <p className="text-sm text-slate-500">No recorded visits yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {analyticsSummary.topPaths.map(([route, count]) => (
                    <div key={route} className="py-2.5 flex items-center justify-between text-sm">
                      <span className="font-mono text-slate-700 dark:text-slate-300">{route}</span>
                      <span className="font-mono text-slate-500 tabular-nums">{count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
