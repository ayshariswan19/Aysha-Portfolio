export interface ProfileInfo {
  fullName: string;
  professionalTitle: string;
  heroBadge: string;
  heroIntro: string;
  shortBio: string;
  aboutMe: string;
  degree: string;
  faculty: string;
  university: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  availabilityText: string;
  isAvailable: boolean;
  profilePhotoUrl: string;
  expertiseQuote: string;
  heroMetricValue: string;
  heroMetricLabel: string;
}

export interface WebsiteSettings {
  siteTitle: string;
  metaDescription: string;
  heroHeadline: string;
  leftSidebarText: string;
  rightSidebarText: string;
  footerCopyright: string;
  footerTagline: string;
}

export interface SkillItem {
  id: number;
  name: string;
  proficiency: number;
  category: string;
  description: string;
  displayOrder: number;
}

export interface CompetencyItem {
  id: number;
  title: string;
  description: string;
  iconName: string;
  displayOrder: number;
}

export interface ProjectImageItem {
  id: number;
  projectId: number;
  imageUrl: string;
  caption: string;
  displayOrder: number;
}

export interface ProjectItem {
  id: number;
  projectNumber: string;
  year?: string;
  title: string;
  subtitle: string;
  description: string;
  insights: string;
  technologies: string[];
  thumbnailUrl: string;
  galleryImages: ProjectImageItem[];
  githubUrl: string;
  liveDemoUrl: string;
  isPublished: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CertificateItem {
  id: number;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  fileUrl: string;
  fileType: 'image' | 'pdf' | string;
  originalFilename: string;
  credentialUrl: string;
  isPublished: boolean;
  displayOrder: number;
}

export interface ResumeInfo {
  id: number;
  originalFilename: string;
  fileUrl: string;
  fileSizeBytes: number;
  uploadedAt: string;
}

export interface TestimonialItem {
  id: number;
  authorName: string;
  authorRole: string;
  quote: string;
  avatarUrl: string;
  rating: number;
  isDemo: boolean;
  isPublished: boolean;
  displayOrder: number;
}

export interface PublicPortfolioPayload {
  profile: ProfileInfo;
  settings: WebsiteSettings;
  skills: SkillItem[];
  competencies: CompetencyItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  resume: ResumeInfo | null;
  testimonials: TestimonialItem[];
}
