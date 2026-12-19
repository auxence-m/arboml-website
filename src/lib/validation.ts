import {z} from "zod";
import {services} from "@/lib/data";

export const contactFormSchema = z.object({
    fullName: z.string().trim().min(1, {error: "Ce champ est requis"})
        .max(100, {error: "Veuillez limitez votre nom complet à 100 caractères."}),

    email: z.string().trim().min(1, {error: "Ce champ est requis"})
        .pipe(z.email({
            pattern: z.regexes.rfc5322Email,
            error: "Veuillez saisir une adresse courriel valide (ex: nom@exemple.com)"
        })),

    phoneNumber: z.string().trim().min(1, {error: "Ce champ est requis"})
        .regex(/^(?:\+?1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}$/, {error: "Veuillez saisir un numéro de téléphone valide"}),

    municipality: z.string().trim().min(2, {error: "Ce champ est requis"})
        .max(50, {error: "Veuillez saisir une municipalité valide (50 caractère maximum)"}),

    services: z.array(z.enum(services.map(({name}) => name), {error: "Veuillez choisir un service parmi les options proposées."}))
        .min(1, {error: "Veuillez sélectionner au moins un service."}),

    description: z.string().trim().min(1, {error: "Ce champ est requis"})
        .min(15, {error: "Veuillez ajoutez quelques détails à votre demande (15 caractère minimum)"})
        .max(2000, "Veuillez limitez votre message à 2000 caractères."),

    consent: z.literal("accept", {error: "Veuillez accepter d’être contacté(e) pour envoyer votre demande."}),

    submittedAt: z.iso.datetime(),

    submissionId: z.uuidv4()
});