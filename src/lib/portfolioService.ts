import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaults';
import type {
  AnalyticsEventItem,
  BudgetOption,
  InquiryItem,
  InquiryStatus,
  ProjectItem,
  ServiceDropdownValue,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from '../types/portfolio';

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return null;
}

// --- Public Reads ---
export async function fetchSiteSettings(): Promise<SiteSettings> {
  const path = 'siteSettings/profile';
  try {
    const snap = await getDoc(doc(db, 'siteSettings', 'profile'));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    const data = snap.data();
    return {
      availabilityStatus: data.availabilityStatus ?? DEFAULT_SITE_SETTINGS.availabilityStatus,
      availabilityNote: data.availabilityNote ?? DEFAULT_SITE_SETTINGS.availabilityNote,
      resumeUrl: data.resumeUrl ?? '',
      email: data.email ?? DEFAULT_SITE_SETTINGS.email,
      phone: data.phone ?? DEFAULT_SITE_SETTINGS.phone,
      linkedinUrl: data.linkedinUrl ?? DEFAULT_SITE_SETTINGS.linkedinUrl,
      githubUrl: data.githubUrl ?? DEFAULT_SITE_SETTINGS.githubUrl,
      whatsappNumber: data.whatsappNumber ?? DEFAULT_SITE_SETTINGS.whatsappNumber,
      updatedAt: toDate(data.updatedAt),
    };
  } catch (error) {
    console.warn('Using default site settings:', path, error);
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function fetchProjects(): Promise<ProjectItem[]> {
  try {
    const q = query(collection(db, 'projects'), orderBy('displayOrder', 'asc'), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_PROJECTS;
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        slug: String(data.slug ?? d.id),
        title: String(data.title ?? ''),
        shortDescription: String(data.shortDescription ?? ''),
        fullDescription: String(data.fullDescription ?? ''),
        status: data.status === 'Developing' ? 'Developing' : 'Completed',
        category: String(data.category ?? 'Web Application'),
        featured: Boolean(data.featured),
        imageUrl: String(data.imageUrl ?? ''),
        previewType: (data.previewType ?? 'custom') as ProjectItem['previewType'],
        techStack: Array.isArray(data.techStack) ? data.techStack.map(String) : [],
        features: Array.isArray(data.features) ? data.features.map(String) : [],
        githubUrl: String(data.githubUrl ?? ''),
        liveDemoUrl: String(data.liveDemoUrl ?? ''),
        displayOrder: Number(data.displayOrder ?? 0),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    console.warn('Using default projects:', error);
    return DEFAULT_PROJECTS;
  }
}

export async function fetchServices(): Promise<ServiceItem[]> {
  try {
    const q = query(collection(db, 'services'), orderBy('displayOrder', 'asc'), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_SERVICES;
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        slug: String(data.slug ?? d.id),
        title: String(data.title ?? ''),
        summary: String(data.summary ?? ''),
        inquiryValue: String(data.inquiryValue ?? 'Other') as ServiceDropdownValue,
        iconKey: String(data.iconKey ?? 'layers'),
        deliverables: Array.isArray(data.deliverables) ? data.deliverables.map(String) : [],
        displayOrder: Number(data.displayOrder ?? 0),
        active: Boolean(data.active ?? true),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    console.warn('Using default services:', error);
    return DEFAULT_SERVICES;
  }
}

export async function fetchApprovedTestimonials(): Promise<TestimonialItem[]> {
  try {
    const q = query(
      collection(db, 'testimonials'),
      where('approved', '==', true),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        clientName: String(data.clientName ?? ''),
        clientRole: String(data.clientRole ?? ''),
        company: String(data.company ?? ''),
        quote: String(data.quote ?? ''),
        projectContext: String(data.projectContext ?? ''),
        approved: Boolean(data.approved),
        createdAt: toDate(data.createdAt),
      };
    });
  } catch (error) {
    console.warn('Unable to load testimonials:', error);
    return [];
  }
}

// --- Public Writes (Validated strictly by Firestore rules) ---
export interface SubmitInquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceRequired: ServiceDropdownValue;
  projectDescription: string;
  estimatedBudget: BudgetOption;
  expectedTimeline: string;
  additionalRequirements: string;
}

export async function submitProjectInquiry(payload: SubmitInquiryPayload): Promise<string> {
  const path = 'inquiries';
  try {
    const docRef = await addDoc(collection(db, path), {
      fullName: payload.fullName.trim().slice(0, 100),
      email: payload.email.trim().slice(0, 160),
      phone: payload.phone.trim().slice(0, 30),
      company: payload.company.trim().slice(0, 120),
      serviceRequired: payload.serviceRequired,
      projectDescription: payload.projectDescription.trim().slice(0, 3000),
      estimatedBudget: payload.estimatedBudget,
      expectedTimeline: payload.expectedTimeline.trim().slice(0, 100),
      additionalRequirements: payload.additionalRequirements.trim().slice(0, 1500),
      status: 'New',
      adminNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    // Record anonymized inquiry submission event
    logAnalyticsEvent('inquiry_submit', '/contact').catch(() => {});
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function logAnalyticsEvent(
  eventType: AnalyticsEventItem['eventType'],
  eventPath: string
): Promise<void> {
  const safePath = (eventPath.startsWith('/') ? eventPath : `/${eventPath}`).slice(0, 160);
  try {
    await addDoc(collection(db, 'analyticsEvents'), {
      eventType,
      path: safePath,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking analytics failure should never disrupt UX
  }
}

// --- Admin Operations (Strictly guarded by verified admin email / rules) ---
export async function seedInitialPortfolioContent(): Promise<void> {
  const batch = writeBatch(db);
  batch.set(doc(db, 'siteSettings', 'profile'), {
    ...DEFAULT_SITE_SETTINGS,
    updatedAt: serverTimestamp(),
  });
  for (const project of DEFAULT_PROJECTS) {
    const { id, updatedAt: _u, ...rest } = project;
    batch.set(doc(db, 'projects', id), {
      ...rest,
      updatedAt: serverTimestamp(),
    });
  }
  for (const service of DEFAULT_SERVICES) {
    const { id, updatedAt: _u, ...rest } = service;
    batch.set(doc(db, 'services', id), {
      ...rest,
      updatedAt: serverTimestamp(),
    });
  }
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}

export async function saveSiteSettings(settings: Omit<SiteSettings, 'updatedAt'>): Promise<void> {
  const path = 'siteSettings/profile';
  try {
    await setDoc(doc(db, 'siteSettings', 'profile'), {
      availabilityStatus: settings.availabilityStatus,
      availabilityNote: settings.availabilityNote.trim().slice(0, 240),
      resumeUrl: settings.resumeUrl.trim().slice(0, 300),
      email: settings.email.trim().slice(0, 160),
      phone: settings.phone.trim().slice(0, 30),
      linkedinUrl: settings.linkedinUrl.trim().slice(0, 300),
      githubUrl: settings.githubUrl.trim().slice(0, 300),
      whatsappNumber: settings.whatsappNumber.replace(/\D/g, '').slice(0, 15),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAllInquiries(): Promise<InquiryItem[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        fullName: String(data.fullName ?? ''),
        email: String(data.email ?? ''),
        phone: String(data.phone ?? ''),
        company: String(data.company ?? ''),
        serviceRequired: String(data.serviceRequired ?? 'Other') as ServiceDropdownValue,
        projectDescription: String(data.projectDescription ?? ''),
        estimatedBudget: String(data.estimatedBudget ?? "Let's Discuss") as BudgetOption,
        expectedTimeline: String(data.expectedTimeline ?? ''),
        additionalRequirements: String(data.additionalRequirements ?? ''),
        status: String(data.status ?? 'New') as InquiryStatus,
        adminNotes: String(data.adminNotes ?? ''),
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus,
  adminNotes: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      adminNotes: adminNotes.trim().slice(0, 1500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiry(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveProject(project: Omit<ProjectItem, 'updatedAt'>): Promise<void> {
  const safeId = project.id.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase().slice(0, 100);
  const path = `projects/${safeId}`;
  try {
    await setDoc(doc(db, 'projects', safeId), {
      slug: project.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 100),
      title: project.title.trim().slice(0, 120),
      shortDescription: project.shortDescription.trim().slice(0, 400),
      fullDescription: project.fullDescription.trim().slice(0, 4000),
      status: project.status,
      category: project.category.trim().slice(0, 80),
      featured: Boolean(project.featured),
      imageUrl: project.imageUrl.trim().slice(0, 500),
      previewType: project.previewType,
      techStack: project.techStack.map((t) => t.trim()).filter(Boolean).slice(0, 20),
      features: project.features.map((f) => f.trim()).filter(Boolean).slice(0, 30),
      githubUrl: project.githubUrl.trim().slice(0, 300),
      liveDemoUrl: project.liveDemoUrl.trim().slice(0, 300),
      displayOrder: Math.max(0, Math.min(1000, Number(project.displayOrder) || 0)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeProject(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveService(service: Omit<ServiceItem, 'updatedAt'>): Promise<void> {
  const safeId = service.id.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase().slice(0, 100);
  const path = `services/${safeId}`;
  try {
    await setDoc(doc(db, 'services', safeId), {
      slug: service.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 100),
      title: service.title.trim().slice(0, 120),
      summary: service.summary.trim().slice(0, 400),
      inquiryValue: service.inquiryValue.trim().slice(0, 100),
      iconKey: service.iconKey.trim().slice(0, 40),
      deliverables: service.deliverables.map((d) => d.trim()).filter(Boolean).slice(0, 15),
      displayOrder: Math.max(0, Math.min(1000, Number(service.displayOrder) || 0)),
      active: Boolean(service.active),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeService(serviceId: string): Promise<void> {
  const path = `services/${serviceId}`;
  try {
    await deleteDoc(doc(db, 'services', serviceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllTestimonialsAdmin(): Promise<TestimonialItem[]> {
  const path = 'testimonials';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        clientName: String(data.clientName ?? ''),
        clientRole: String(data.clientRole ?? ''),
        company: String(data.company ?? ''),
        quote: String(data.quote ?? ''),
        projectContext: String(data.projectContext ?? ''),
        approved: Boolean(data.approved),
        createdAt: toDate(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createTestimonial(
  item: Omit<TestimonialItem, 'id' | 'createdAt'>
): Promise<void> {
  const path = 'testimonials';
  try {
    await addDoc(collection(db, path), {
      clientName: item.clientName.trim().slice(0, 100),
      clientRole: item.clientRole.trim().slice(0, 120),
      company: item.company.trim().slice(0, 120),
      quote: item.quote.trim().slice(0, 1200),
      projectContext: item.projectContext.trim().slice(0, 160),
      approved: Boolean(item.approved),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateTestimonial(item: Omit<TestimonialItem, 'createdAt'>): Promise<void> {
  const path = `testimonials/${item.id}`;
  try {
    await updateDoc(doc(db, 'testimonials', item.id), {
      clientName: item.clientName.trim().slice(0, 100),
      clientRole: item.clientRole.trim().slice(0, 120),
      company: item.company.trim().slice(0, 120),
      quote: item.quote.trim().slice(0, 1200),
      projectContext: item.projectContext.trim().slice(0, 160),
      approved: Boolean(item.approved),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeTestimonial(id: string): Promise<void> {
  const path = `testimonials/${id}`;
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAnalyticsEvents(): Promise<AnalyticsEventItem[]> {
  const path = 'analyticsEvents';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(500));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        eventType: data.eventType as AnalyticsEventItem['eventType'],
        path: String(data.path ?? '/'),
        createdAt: toDate(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
