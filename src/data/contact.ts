import { z } from "zod";

export const experienceOptions = [
  "De la graine au koki (atelier complet)",
  "Cueillette et dégustation du vin de palme",
  "Randonnées guidées dans la localité",
  "Visite guidée des chutes de Tarzan",
  "Culture Sawa, mémoire & artisanat",
  "Excursion journée depuis Douala ou Nkongsamba",
  "Séjour sur mesure / conseil hébergement",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom complet."),
  phone: z.string().trim().min(8, "Indiquez un numéro de téléphone ou WhatsApp."),
  email: z.string().trim().email("Indiquez une adresse e-mail valide."),
  date: z.string().trim().min(1, "Choisissez une date souhaitée."),
  people: z.coerce.number().int().min(1, "Au moins 1 personne.").max(50),
  experience: z.string().trim().min(1, "Sélectionnez un type d’expérience."),
  message: z.string().trim().min(10, "Précisez votre demande (10 caractères min.).").max(2000),
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
