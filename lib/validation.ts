import { z } from "zod";
import { PERMIT_TYPES } from "./types";

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Le nom complet doit contenir au moins 2 caractères.")
      .max(100, "Le nom complet est trop long."),
    email: z.string().trim().email("Veuillez saisir une adresse e-mail valide.").toLowerCase(),
    phone: z
      .string()
      .trim()
      .min(8, "Veuillez saisir un numéro de téléphone valide.")
      .max(25, "Le numéro de téléphone est trop long."),
    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
      .max(128, "Le mot de passe est trop long."),
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, {
      error: "Vous devez accepter les conditions d'utilisation.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().trim().email("Adresse e-mail invalide.").toLowerCase(),
  password: z.string().min(1, "Veuillez saisir votre mot de passe."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Veuillez saisir une adresse e-mail valide.").toLowerCase(),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2, "Le nom complet est requis.").max(100),
  phone: z.string().trim().min(8, "Numéro de téléphone invalide.").max(25),
  emailNotifications: z.boolean().optional(),
  soundNotifications: z.boolean().optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Mot de passe actuel requis."),
    newPassword: z.string().min(8, "Le nouveau mot de passe doit contenir au moins 8 caractères."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export const createPermitSchema = z.object({
  permitType: z.enum(PERMIT_TYPES, {
    error: "Veuillez sélectionner un type de permis.",
  }),
  applicantNotes: z
    .string()
    .trim()
    .min(5, "Décrivez brièvement votre situation ou besoin.")
    .max(1500, "Description trop longue (1500 caractères max)."),
});

export const adminUpdatePermitSchema = z.object({
  status: z.enum([
    "DEMANDE_RECUE",
    "EN_COURS_TRAITEMENT",
    "DOCUMENTS_A_COMPLETER",
    "DEMARCHE_EN_COURS",
    "DOSSIER_TERMINE",
  ]),
  adminObservations: z.string().trim().max(2000),
});

export const adminUpdateUserSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  phone: z.string().trim().min(8).max(25).optional(),
  status: z.enum(["ACTIVE", "SUSPENDED"]).optional(),
  role: z.enum(["USER", "ADMIN"]).optional(),
});

export const contactInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Nom et prénom requis.").max(100),
  email: z.string().trim().email("E-mail invalide.").toLowerCase(),
  phone: z.string().trim().min(8, "Téléphone requis.").max(25),
  subject: z.string().trim().min(3, "Objet requis.").max(140),
  message: z.string().trim().min(10, "Votre message doit contenir au moins 10 caractères.").max(2000),
});

export const siteContentSchema = z.object({
  companyName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(2).max(160),
  heroTitle: z.string().trim().min(5).max(180),
  heroSubtitle: z.string().trim().min(10).max(500),
  heroCtaPrimary: z.string().trim().min(2).max(60),
  heroCtaSecondary: z.string().trim().min(2).max(60),
  aboutHistory: z.string().trim().min(10).max(2000),
  aboutMission: z.string().trim().min(10).max(1500),
  aboutVision: z.string().trim().min(10).max(1500),
  aboutValues: z.array(z.string().trim().min(2).max(120)).min(1),
  aboutCommitment: z.string().trim().min(10).max(1500),
  contactPhone: z.string().trim().min(5).max(40),
  contactEmail: z.string().trim().email(),
  contactAddress: z.string().trim().min(5).max(200),
  contactHours: z.string().trim().min(3).max(120),
  socialFacebook: z.string().trim().max(200),
  socialInstagram: z.string().trim().max(200),
  socialWhatsapp: z.string().trim().max(200),
  services: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        title: z.string().trim().min(2).max(120),
        description: z.string().trim().min(10).max(600),
        badge: z.string().trim().min(1).max(40),
        duration: z.string().trim().min(1).max(60),
        features: z.array(z.string().trim().min(2).max(120)).min(1),
      })
    )
    .min(1),
  testimonials: z.array(
    z.object({
      id: z.string().trim().min(1),
      author: z.string().trim().min(2).max(80),
      role: z.string().trim().min(2).max(80),
      quote: z.string().trim().min(10).max(500),
      rating: z.number().int().min(1).max(5),
    })
  ),
  legalCompanyInfo: z.string().trim().min(10).max(1500),
});
