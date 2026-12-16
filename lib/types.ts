export type UserRole = "USER" | "ADMIN";
export type UserStatus = "ACTIVE" | "SUSPENDED";

export type PermitStatus =
  | "DEMANDE_RECUE"
  | "EN_COURS_TRAITEMENT"
  | "DOCUMENTS_A_COMPLETER"
  | "DEMARCHE_EN_COURS"
  | "DOSSIER_TERMINE";

export type MessageType = "TEXT" | "AUDIO" | "IMAGE";
export type NotificationType = "MESSAGE" | "DOSSIER" | "SYSTEM";

export interface PublicUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  role: UserRole;
  status: UserStatus;
  emailNotifications: boolean;
  soundNotifications: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationSummary {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  userAvatarUrl: string | null;
  userStatus: UserStatus;
  subject: string;
  lastMessageAt: string;
  createdAt: string;
  lastMessagePreview: string | null;
  lastMessageType: MessageType | null;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatarUrl: string | null;
  senderRole: UserRole;
  type: MessageType;
  content: string | null;
  fileUrl: string | null;
  fileName: string | null;
  fileSize: number | null;
  mimeType: string | null;
  durationSec: number | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export interface PermitApplication {
  id: string;
  reference: string;
  userId: string;
  userName?: string;
  userEmail?: string;
  permitType: string;
  status: PermitStatus;
  applicantNotes: string;
  adminObservations: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  duration: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  rating: number;
}

export interface SiteContentData {
  companyName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  aboutHistory: string;
  aboutMission: string;
  aboutVision: string;
  aboutValues: string[];
  aboutCommitment: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  contactHours: string;
  socialFacebook: string;
  socialInstagram: string;
  socialWhatsapp: string;
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  legalCompanyInfo: string;
}

export const PERMIT_STATUS_META: Record<
  PermitStatus,
  { label: string; step: number; description: string; colorClass: string }
> = {
  DEMANDE_RECUE: {
    label: "Demande reçue",
    step: 1,
    description: "Votre demande a bien été enregistrée par notre équipe.",
    colorClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
  EN_COURS_TRAITEMENT: {
    label: "Dossier en cours de traitement",
    step: 2,
    description: "Un conseiller vérifie vos informations et prépare votre dossier.",
    colorClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  DOCUMENTS_A_COMPLETER: {
    label: "Documents à compléter",
    step: 3,
    description: "Des pièces justificatives complémentaires sont attendues via la messagerie.",
    colorClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  DEMARCHE_EN_COURS: {
    label: "Démarche en cours",
    step: 4,
    description: "Votre dossier est transmis et suivi auprès des services compétents.",
    colorClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  DOSSIER_TERMINE: {
    label: "Dossier terminé",
    step: 5,
    description: "Votre démarche est finalisée avec succès.",
    colorClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
};

export const PERMIT_TYPES = [
  "Permis B (Voiture)",
  "Permis A / Moto",
  "Permis C / Poids lourd",
  "Conduite accompagnée (AAC)",
  "Renouvellement / Duplicata",
  "Échange de permis étranger",
] as const;
