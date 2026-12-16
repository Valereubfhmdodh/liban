import { createClient } from "./supabase/server";
import type {
  AppNotification,
  ChatMessage,
  ConversationSummary,
  MessageType,
  NotificationType,
  PermitApplication,
  PermitStatus,
  PublicUser,
  SiteContentData,
  UserRole,
  UserStatus,
} from "./types";

const DEFAULT_SITE_CONTENT: SiteContentData = {
  companyName: "PermisPro",
  tagline: "Votre accompagnement personnalisé pour créer, suivre et obtenir votre permis de conduire.",
  heroTitle: "Obtenez votre permis de conduire sereinement, avec un suivi direct et humain.",
  heroSubtitle:
    "De la constitution de votre dossier administratif jusqu'à la délivrance du titre, échangez en temps réel avec nos conseillers par texte, message vocal ou photo.",
  heroCtaPrimary: "Créer mon espace",
  heroCtaSecondary: "Découvrir nos services",
  aboutHistory:
    "Fondée par des spécialistes de la mobilité et des démarches administratives routières, PermisPro est née d'un constat simple : obtenir ou renouveler un permis de conduire ne devrait jamais être un parcours du combattant. Depuis notre lancement, nous accompagnons chaque candidat avec clarté, réactivité et transparence.",
  aboutMission:
    "Simplifier chaque étape administrative de l'obtention du permis de conduire grâce à une plateforme numérique fluide, sécurisée et reliée en direct à des conseillers dédiés.",
  aboutVision:
    "Devenir la référence de l'accompagnement digital pour les démarches de permis de conduire, en alliant la rapidité du temps réel (écrit, audio, photo) à la fiabilité d'un suivi de dossier rigoureux.",
  aboutValues: [
    "Transparence totale sur l'avancement de chaque dossier",
    "Réactivité grâce à la messagerie instantanée multiformat",
    "Confidentialité et protection stricte des documents personnels",
    "Accompagnement humain adapté à chaque profil",
  ],
  aboutCommitment:
    "Chaque dossier est vérifié avec soin afin d'éviter les rejets pour pièce manquante. Nos conseillers vous répondent directement depuis votre espace personnel et vous informent à chaque changement de statut.",
  contactPhone: "+33 1 84 60 24 90",
  contactEmail: "contact@permispro.fr",
  contactAddress: "48 Avenue de la République, 75011 Paris, France",
  contactHours: "Lun - Sam : 08h30 à 19h00",
  socialFacebook: "https://facebook.com/permispro",
  socialInstagram: "https://instagram.com/permispro",
  socialWhatsapp: "https://wa.me/33184602490",
  services: [
    {
      id: "permis-b",
      title: "Création dossier Permis B",
      description:
        "Montage complet de votre dossier NEPH, vérification des pièces justificatives et suivi jusqu'à la convocation.",
      badge: "Populaire",
      duration: "Dossier validé sous 48h",
      features: ["Vérification photo & justificatifs", "Suivi en temps réel", "Support messagerie directe"],
    },
    {
      id: "permis-moto",
      title: "Permis A / Moto & Scooter",
      description:
        "Accompagnement dédié aux catégories A1, A2 et passerelle A avec contrôle des attestations requises.",
      badge: "Deux-roues",
      duration: "Prise en charge immédiate",
      features: ["Contrôle attestation ASSR/ASR", "Validation rapide des pièces", "Rappels et notifications"],
    },
    {
      id: "echange-renouvellement",
      title: "Renouvellement & Duplicata",
      description:
        "Démarches simplifiées en cas de perte, vol, détérioration, fin de validité ou changement d'état civil.",
      badge: "Rapide",
      duration: "Accompagnement express",
      features: ["Liste personnalisée des pièces", "Envoi sécurisé par photo", "Suivi de fabrication du titre"],
    },
    {
      id: "echange-etranger",
      title: "Échange de permis étranger",
      description:
        "Assistance complète pour la traduction, la conformité des justificatifs et le suivi administratif de votre échange.",
      badge: "Sur mesure",
      duration: "Suivi dédié pas à pas",
      features: ["Analyse de recevabilité", "Échanges vocaux avec un expert", "Suivi des observations admin"],
    },
  ],
  testimonials: [
    {
      id: "t1",
      author: "Sarah Martin",
      role: "Candidate Permis B",
      quote:
        "J'ai pu envoyer mes justificatifs directement en photo et poser mes questions en message vocal. Dossier validé sans aucune erreur !",
      rating: 5,
    },
    {
      id: "t2",
      author: "Karim Benali",
      role: "Échange permis étranger",
      quote:
        "Le suivi étape par étape m'a énormément rassuré. Dès qu'il manquait un document, j'ai reçu une notification immédiate.",
      rating: 5,
    },
    {
      id: "t3",
      author: "Camille Leroy",
      role: "Renouvellement de titre",
      quote:
        "Interface très claire, réponse de l'administration en quelques minutes et suivi impeccable jusqu'à la clôture du dossier.",
      rating: 5,
    },
  ],
  legalCompanyInfo:
    "PermisPro SAS — Capital social : 25 000 € — SIRET : 912 458 320 00019 — Siège social : 48 Avenue de la République, 75011 Paris — Directeur de publication : Direction PermisPro.",
};

type Row = Record<string, unknown>;

function throwOnError(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

function mapUserRow(row: Row): PublicUser {
  return {
    id: String(row.id),
    fullName: String(row.full_name),
    email: String(row.email),
    phone: String(row.phone),
    avatarUrl: row.avatar_url ? String(row.avatar_url) : null,
    role: row.role as UserRole,
    status: row.status as UserStatus,
    emailNotifications: Boolean(row.email_notifications),
    soundNotifications: Boolean(row.sound_notifications),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapPermitRow(row: Row): PermitApplication {
  const profile = row.profile as Row | null;
  return {
    id: String(row.id),
    reference: String(row.reference),
    userId: String(row.user_id),
    userName: profile?.full_name ? String(profile.full_name) : undefined,
    userEmail: profile?.email ? String(profile.email) : undefined,
    permitType: String(row.permit_type),
    status: row.status as PermitStatus,
    applicantNotes: String(row.applicant_notes ?? ""),
    adminObservations: String(row.admin_observations ?? ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapMessageRow(row: Row): ChatMessage {
  const sender = row.sender as Row | null;
  return {
    id: String(row.id),
    conversationId: String(row.conversation_id),
    senderId: String(row.sender_id),
    senderName: sender?.full_name ? String(sender.full_name) : "",
    senderAvatarUrl: sender?.avatar_url ? String(sender.avatar_url) : null,
    senderRole: row.sender_role as UserRole,
    type: row.type as MessageType,
    content: row.content ? String(row.content) : null,
    fileUrl: row.file_url ? String(row.file_url) : null,
    fileName: row.file_name ? String(row.file_name) : null,
    fileSize: row.file_size === null ? null : Number(row.file_size),
    mimeType: row.mime_type ? String(row.mime_type) : null,
    durationSec: row.duration_sec === null ? null : Number(row.duration_sec),
    isRead: Boolean(row.is_read),
    readAt: row.read_at ? String(row.read_at) : null,
    createdAt: String(row.created_at),
  };
}

async function mapConversationRow(row: Row, viewerRole: UserRole): Promise<ConversationSummary> {
  const supabase = await createClient();
  const profile = row.profile as Row | null;
  const { data: lastMessage, error: lastMessageError } = await supabase
    .from("messages")
    .select("type, content, file_name")
    .eq("conversation_id", String(row.id))
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  throwOnError(lastMessageError);

  const targetSenderRole = viewerRole === "ADMIN" ? "USER" : "ADMIN";
  const { count, error: unreadError } = await supabase
    .from("messages")
    .select("id", { count: "exact", head: true })
    .eq("conversation_id", String(row.id))
    .eq("sender_role", targetSenderRole)
    .eq("is_read", false);
  throwOnError(unreadError);

  let preview: string | null = null;
  if (lastMessage) {
    if (lastMessage.type === "TEXT") preview = lastMessage.content;
    else if (lastMessage.type === "AUDIO") preview = "Message vocal";
    else preview = lastMessage.content || "Photo partagée";
  }

  return {
    id: String(row.id),
    userId: String(row.user_id),
    userName: String(profile?.full_name ?? ""),
    userEmail: String(profile?.email ?? ""),
    userPhone: String(profile?.phone ?? ""),
    userAvatarUrl: profile?.avatar_url ? String(profile.avatar_url) : null,
    userStatus: (profile?.status ?? "ACTIVE") as UserStatus,
    subject: String(row.subject),
    lastMessageAt: String(row.last_message_at),
    createdAt: String(row.created_at),
    lastMessagePreview: preview,
    lastMessageType: lastMessage ? (lastMessage.type as MessageType) : null,
    unreadCount: count ?? 0,
  };
}

export async function getUserById(id: string): Promise<PublicUser | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  throwOnError(error);
  return data ? mapUserRow(data) : null;
}

export async function updateUserProfile(
  userId: string,
  data: {
    fullName: string;
    phone: string;
    emailNotifications?: boolean;
    soundNotifications?: boolean;
  }
): Promise<PublicUser | null> {
  const supabase = await createClient();
  const updates: Row = {
    full_name: data.fullName,
    phone: data.phone,
    updated_at: new Date().toISOString(),
  };
  if (data.emailNotifications !== undefined) updates.email_notifications = data.emailNotifications;
  if (data.soundNotifications !== undefined) updates.sound_notifications = data.soundNotifications;

  const { data: row, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId)
    .select("*")
    .maybeSingle();
  throwOnError(error);
  return row ? mapUserRow(row) : null;
}

export async function updateUserAvatar(
  userId: string,
  avatarUrl: string
): Promise<PublicUser | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .update({ avatar_url: avatarUrl, updated_at: new Date().toISOString() })
    .eq("id", userId)
    .select("*")
    .maybeSingle();
  throwOnError(error);
  return data ? mapUserRow(data) : null;
}

export async function listUsers(search?: string): Promise<PublicUser[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
  throwOnError(error);

  const users = (data ?? []).map(mapUserRow);
  const query = search?.trim().toLowerCase();
  if (!query) return users;
  return users.filter((user) =>
    [user.fullName, user.email, user.phone].some((value) => value.toLowerCase().includes(query))
  );
}

export async function adminUpdateUser(
  userId: string,
  updates: {
    fullName?: string;
    phone?: string;
    status?: UserStatus;
    role?: UserRole;
  }
): Promise<PublicUser | null> {
  const supabase = await createClient();
  const values: Row = { updated_at: new Date().toISOString() };
  if (updates.fullName !== undefined) values.full_name = updates.fullName;
  if (updates.phone !== undefined) values.phone = updates.phone;
  if (updates.status !== undefined) values.status = updates.status;
  if (updates.role !== undefined) values.role = updates.role;

  const { data, error } = await supabase
    .from("profiles")
    .update(values)
    .eq("id", userId)
    .select("*")
    .maybeSingle();
  throwOnError(error);
  return data ? mapUserRow(data) : null;
}

export async function deleteUserAccount(userId: string): Promise<boolean> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("delete_user_account", { target_user_id: userId });
  throwOnError(error);
  return Boolean(data);
}

export async function getOrCreateConversationForUser(
  userId: string,
  subject = "Accompagnement permis de conduire"
): Promise<ConversationSummary> {
  const existing = await listConversationsForUser(userId);
  if (existing[0]) return existing[0];
  return createConversationForUser(userId, subject);
}

export async function createConversationForUser(
  userId: string,
  subject: string
): Promise<ConversationSummary> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("conversations")
    .insert({
      user_id: userId,
      subject: subject.trim() || "Nouvelle demande d'accompagnement",
    })
    .select("*, profile:profiles!conversations_user_id_fkey(id, full_name, email, phone, avatar_url, status)")
    .single();
  throwOnError(error);
  return mapConversationRow(data, "USER");
}

export async function getConversationById(
  conversationId: string,
  viewerRole: UserRole
): Promise<ConversationSummary | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("conversations")
    .select("*, profile:profiles!conversations_user_id_fkey(id, full_name, email, phone, avatar_url, status)")
    .eq("id", conversationId)
    .maybeSingle();
  throwOnError(error);
  return data ? mapConversationRow(data, viewerRole) : null;
}

export async function listConversationsForUser(userId: string): Promise<ConversationSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("conversations")
    .select("*, profile:profiles!conversations_user_id_fkey(id, full_name, email, phone, avatar_url, status)")
    .eq("user_id", userId)
    .order("last_message_at", { ascending: false })
    .limit(1);
  throwOnError(error);
  return Promise.all((data ?? []).map((row) => mapConversationRow(row, "USER")));
}

export async function listAllConversationsForAdmin(search?: string): Promise<ConversationSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("conversations")
    .select("*, profile:profiles!conversations_user_id_fkey(id, full_name, email, phone, avatar_url, status)")
    .order("last_message_at", { ascending: false });
  throwOnError(error);

  const conversations = await Promise.all((data ?? []).map((row) => mapConversationRow(row, "ADMIN")));
  const query = search?.trim().toLowerCase();
  if (!query) return conversations;
  return conversations.filter((conversation) =>
    [conversation.userName, conversation.userEmail, conversation.subject]
      .some((value) => value.toLowerCase().includes(query))
  );
}

export async function listMessages(conversationId: string): Promise<ChatMessage[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*, sender:profiles!messages_sender_id_fkey(full_name, avatar_url)")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });
  throwOnError(error);
  return (data ?? []).map(mapMessageRow);
}

export async function createMessage(input: {
  conversationId: string;
  senderId: string;
  senderRole: UserRole;
  type: MessageType;
  content?: string | null;
  fileUrl?: string | null;
  fileName?: string | null;
  fileSize?: number | null;
  mimeType?: string | null;
  durationSec?: number | null;
}): Promise<ChatMessage> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .insert({
      conversation_id: input.conversationId,
      sender_id: input.senderId,
      sender_role: input.senderRole,
      type: input.type,
      content: input.content ?? null,
      file_url: input.fileUrl ?? null,
      file_name: input.fileName ?? null,
      file_size: input.fileSize ?? null,
      mime_type: input.mimeType ?? null,
      duration_sec: input.durationSec ?? null,
    })
    .select("*, sender:profiles!messages_sender_id_fkey(full_name, avatar_url)")
    .single();
  throwOnError(error);
  return mapMessageRow(data);
}

export async function markConversationRead(
  conversationId: string,
  readerRole: UserRole
): Promise<number> {
  const supabase = await createClient();
  const targetSenderRole = readerRole === "ADMIN" ? "USER" : "ADMIN";
  const { data, error } = await supabase
    .from("messages")
    .update({ is_read: true, read_at: new Date().toISOString() })
    .eq("conversation_id", conversationId)
    .eq("sender_role", targetSenderRole)
    .eq("is_read", false)
    .select("id");
  throwOnError(error);
  return data?.length ?? 0;
}

export async function listPermitsForUser(userId: string): Promise<PermitApplication[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("permit_applications")
    .select("*, profile:profiles!permit_applications_user_id_fkey(full_name, email)")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });
  throwOnError(error);
  return (data ?? []).map(mapPermitRow);
}

export async function listAllPermitsForAdmin(
  statusFilter?: string
): Promise<PermitApplication[]> {
  const supabase = await createClient();
  let query = supabase
    .from("permit_applications")
    .select("*, profile:profiles!permit_applications_user_id_fkey(full_name, email)")
    .order("updated_at", { ascending: false });
  if (statusFilter && statusFilter !== "ALL") query = query.eq("status", statusFilter);
  const { data, error } = await query;
  throwOnError(error);
  return (data ?? []).map(mapPermitRow);
}

export async function createPermitApplication(input: {
  userId: string;
  permitType: string;
  applicantNotes: string;
}): Promise<PermitApplication> {
  const supabase = await createClient();
  const reference = `PRM-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const { data, error } = await supabase
    .from("permit_applications")
    .insert({
      reference,
      user_id: input.userId,
      permit_type: input.permitType,
      applicant_notes: input.applicantNotes,
      status: "DEMANDE_RECUE",
    })
    .select("*, profile:profiles!permit_applications_user_id_fkey(full_name, email)")
    .single();
  throwOnError(error);
  return mapPermitRow(data);
}

export async function updatePermitByAdmin(
  applicationId: string,
  updates: { status: PermitStatus; adminObservations: string }
): Promise<PermitApplication | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("permit_applications")
    .update({
      status: updates.status,
      admin_observations: updates.adminObservations,
      updated_at: new Date().toISOString(),
    })
    .eq("id", applicationId)
    .select("*, profile:profiles!permit_applications_user_id_fkey(full_name, email)")
    .maybeSingle();
  throwOnError(error);
  return data ? mapPermitRow(data) : null;
}

export async function createNotification(input: {
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  link?: string | null;
}): Promise<AppNotification> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("notifications")
    .insert({
      user_id: input.userId,
      title: input.title,
      body: input.body,
      type: input.type,
      link: input.link ?? null,
    })
    .select("*")
    .single();
  throwOnError(error);
  return {
    id: data.id,
    userId: data.user_id,
    title: data.title,
    body: data.body,
    type: data.type,
    link: data.link,
    isRead: data.is_read,
    createdAt: data.created_at,
  };
}

export async function listNotificationsForUser(userId: string): Promise<AppNotification[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(60);
  throwOnError(error);
  return (data ?? []).map((row) => ({
    id: row.id,
    userId: row.user_id,
    title: row.title,
    body: row.body,
    type: row.type as NotificationType,
    link: row.link,
    isRead: row.is_read,
    createdAt: row.created_at,
  }));
}

export async function markNotificationsRead(userId: string, notificationId?: string): Promise<void> {
  const supabase = await createClient();
  let query = supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("user_id", userId);
  if (notificationId) query = query.eq("id", notificationId);
  const { error } = await query;
  throwOnError(error);
}

export async function getUnreadCountsForUser(
  userId: string,
  role: UserRole
): Promise<{ unreadMessages: number; unreadNotifications: number }> {
  const supabase = await createClient();
  const [{ count: unreadNotifications, error: notificationError }, conversationResult] =
    await Promise.all([
      supabase
        .from("notifications")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId)
        .eq("is_read", false),
      role === "ADMIN"
        ? Promise.resolve({ data: null, error: null })
        : supabase.from("conversations").select("id").eq("user_id", userId),
    ]);
  throwOnError(notificationError);
  throwOnError(conversationResult.error);

  let messagesQuery = supabase
    .from("messages")
    .select("id", { count: "exact", head: true })
    .eq("sender_role", role === "ADMIN" ? "USER" : "ADMIN")
    .eq("is_read", false);
  if (role !== "ADMIN") {
    const conversationIds = (conversationResult.data ?? []).map((row) => row.id);
    if (conversationIds.length === 0) {
      return { unreadMessages: 0, unreadNotifications: unreadNotifications ?? 0 };
    }
    messagesQuery = messagesQuery.in("conversation_id", conversationIds);
  }
  const { count: unreadMessages, error: messageError } = await messagesQuery;
  throwOnError(messageError);
  return {
    unreadMessages: unreadMessages ?? 0,
    unreadNotifications: unreadNotifications ?? 0,
  };
}

export async function getSiteContent(): Promise<SiteContentData> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_contents")
    .select("value")
    .eq("key", "main")
    .maybeSingle();
  throwOnError(error);
  return data?.value
    ? { ...DEFAULT_SITE_CONTENT, ...(data.value as Partial<SiteContentData>) }
    : DEFAULT_SITE_CONTENT;
}

export async function updateSiteContent(content: SiteContentData): Promise<SiteContentData> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("site_contents")
    .upsert({ key: "main", value: content, updated_at: new Date().toISOString() });
  throwOnError(error);
  return getSiteContent();
}

export async function createContactInquiry(input: {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<{ id: string; createdAt: string }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("contact_inquiries")
    .insert({
      full_name: input.fullName,
      email: input.email,
      phone: input.phone,
      subject: input.subject,
      message: input.message,
    })
    .select("id, created_at")
    .single();
  throwOnError(error);
  if (!data) throw new Error("Supabase did not return the created contact inquiry.");
  return { id: data.id, createdAt: data.created_at };
}

export async function listContactInquiries(): Promise<
  Array<{
    id: string;
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    createdAt: string;
  }>
> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("contact_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);
  throwOnError(error);
  return (data ?? []).map((row) => ({
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    createdAt: row.created_at,
  }));
}

export async function getAdminStats(): Promise<{
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  totalMessages: number;
  unreadUserMessages: number;
  totalConversations: number;
  totalApplications: number;
  applicationsByStatus: Record<PermitStatus, number>;
  recentApplications: PermitApplication[];
  recentInquiriesCount: number;
}> {
  const supabase = await createClient();
  const [
    totalUsers,
    activeUsers,
    suspendedUsers,
    totalMessages,
    unreadUserMessages,
    totalConversations,
    applications,
    recentInquiries,
    recentApplications,
  ] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "USER"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "USER").eq("status", "ACTIVE"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "USER").eq("status", "SUSPENDED"),
    supabase.from("messages").select("id", { count: "exact", head: true }),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("sender_role", "USER").eq("is_read", false),
    supabase.from("conversations").select("id", { count: "exact", head: true }),
    supabase.from("permit_applications").select("status"),
    supabase.from("contact_inquiries").select("id", { count: "exact", head: true }),
    supabase
      .from("permit_applications")
      .select("*, profile:profiles!permit_applications_user_id_fkey(full_name, email)")
      .order("updated_at", { ascending: false })
      .limit(5),
  ]);
  for (const result of [
    totalUsers,
    activeUsers,
    suspendedUsers,
    totalMessages,
    unreadUserMessages,
    totalConversations,
    applications,
    recentInquiries,
    recentApplications,
  ]) {
    throwOnError(result.error);
  }

  const applicationsByStatus: Record<PermitStatus, number> = {
    DEMANDE_RECUE: 0,
    EN_COURS_TRAITEMENT: 0,
    DOCUMENTS_A_COMPLETER: 0,
    DEMARCHE_EN_COURS: 0,
    DOSSIER_TERMINE: 0,
  };
  for (const application of applications.data ?? []) {
    const status = application.status as PermitStatus;
    applicationsByStatus[status] += 1;
  }

  return {
    totalUsers: totalUsers.count ?? 0,
    activeUsers: activeUsers.count ?? 0,
    suspendedUsers: suspendedUsers.count ?? 0,
    totalMessages: totalMessages.count ?? 0,
    unreadUserMessages: unreadUserMessages.count ?? 0,
    totalConversations: totalConversations.count ?? 0,
    totalApplications: applications.data?.length ?? 0,
    applicationsByStatus,
    recentApplications: (recentApplications.data ?? []).map(mapPermitRow),
    recentInquiriesCount: recentInquiries.count ?? 0,
  };
}
