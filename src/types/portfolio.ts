export type AvailabilityStatus =
  | 'Available for Freelance Projects'
  | 'Limited Availability'
  | 'Currently Booked';

export type ProjectStatus = 'Developing' | 'Completed';

export type PreviewType =
  | 'ems'
  | 'quiz'
  | 'landing'
  | 'calculator'
  | 'todo'
  | 'temperature'
  | 'custom';

export type InquiryStatus =
  | 'New'
  | 'Reviewed'
  | 'In Discussion'
  | 'Accepted'
  | 'Archived';

export type ServiceDropdownValue =
  | 'Full Stack Web Development'
  | 'Java Backend Development'
  | 'React Frontend Development'
  | 'Business Management System'
  | 'Database Development'
  | 'Bug Fixing'
  | 'Website Maintenance'
  | 'Custom Software Development'
  | 'Other';

export type BudgetOption =
  | 'Below ₹5,000'
  | '₹5,000–₹15,000'
  | '₹15,000–₹30,000'
  | '₹30,000–₹50,000'
  | 'Above ₹50,000'
  | "Let's Discuss";

export interface SiteSettings {
  availabilityStatus: AvailabilityStatus;
  availabilityNote: string;
  resumeUrl: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  whatsappNumber: string;
  updatedAt?: Date | null;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  status: ProjectStatus;
  category: string;
  featured: boolean;
  imageUrl: string;
  previewType: PreviewType;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl: string;
  displayOrder: number;
  updatedAt?: Date | null;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  inquiryValue: ServiceDropdownValue;
  iconKey: string;
  deliverables: string[];
  displayOrder: number;
  active: boolean;
  updatedAt?: Date | null;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  quote: string;
  projectContext: string;
  approved: boolean;
  createdAt?: Date | null;
}

export interface InquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceRequired: ServiceDropdownValue;
  projectDescription: string;
  estimatedBudget: BudgetOption;
  expectedTimeline: string;
  additionalRequirements: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface AnalyticsEventItem {
  id: string;
  eventType: 'page_view' | 'inquiry_submit' | 'resume_download' | 'whatsapp_click';
  path: string;
  createdAt?: Date | null;
}
