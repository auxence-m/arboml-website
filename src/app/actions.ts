"use server";

import {z} from "zod";
import {redirect} from "next/navigation";
import {cookies} from "next/headers";
import {services} from "@/lib/data";
import {sendContactEmails} from "@/lib/emails";
import {ContactFormState} from "@/lib/types";

const formSchema = z.object({
    fullName: z.string().trim().min(1, {error: "Ce champ est requis"})
        .min(3, {error: "Veuillez saisir un nom valide (3 caractère minimum)"}),

    email: z.string().trim().min(1, {error: "Ce champ est requis"})
        .pipe(z.email({pattern: z.regexes.rfc5322Email, error: "Veuillez saisir une adresse courriel valide (ex: nom@exemple.com)"})),

    phoneNumber: z.string().trim().min(1, {error: "Ce champ est requis"})
        .regex(/^(?:\+?1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}$/, {error: "Veuillez saisir un numéro de téléphone valide"}),

    municipality: z.string().trim().min(1, {error: "Ce champ est requis"})
        .min(3, {error: "Veuillez saisir un une municipalité valide (3 caractère minimum)"}),

    services: z.array(z.enum(services.map(({ name }) => name), {error: "Veuillez choisir un service parmi les options proposées."}))
        .min(1, {error: "Veuillez sélectionner au moins un service."}),

    description: z.string({error: "Ce champ est requis"}).trim().min(1, {error: "Ce champ est requis"})
        .min(15, {error: "Veuillez ajoutez quelques détails à votre demande (15 caractère minimum)"})
        .max(2000, "Veuillez limitez votre message à 2000 caractères."),

    consent: z.literal("accept", {error: "Veuillez accepter d’être contacté(e) pour envoyer votre demande."}),

    submittedAt: z.iso.datetime(),

    submissionId: z.uuidv4()
});

export async function submitForm(previousState: ContactFormState, formData: FormData):Promise<ContactFormState> {
    // Bot detected — silently ignore
    if (formData.get("contactWebsite")) {
        redirect("/")
    }

    const validatedFields= formSchema.safeParse({
        fullName: formData.get("fullName") ?? "",
        email: formData.get("email") ?? "",
        phoneNumber: formData.get("phoneNumber") ?? "",
        municipality: formData.get("municipality")?? "",
        services: formData.getAll("services").sort(),
        description: formData.get("description") ?? "",
        consent: formData.get("consent") ?? "",
        submittedAt: formData.get("submittedAt"),
        submissionId: formData.get("submissionId"),
    });

    if (!validatedFields.success) {
        const  fieldErrors  = z.flattenError(validatedFields.error).fieldErrors

        // Unvalidated submissionID or submittedAt is a form error
        if (fieldErrors.submissionId || fieldErrors.submittedAt) {
            return {
                errors: {},
                formErrorMessage: "Une erreur s'est produite durant l'envoi de votre demande. Veuillez réessayer",
            };
        }

        return { errors : fieldErrors }
    }


    try {
        await sendContactEmails(validatedFields.data);
    } catch (error) {
        console.error("Contact form email submission failed: ", error);

        return {
            errors: {},
            formErrorMessage: "Nous n’avons pas pu confirmer l’envoi de votre demande. Veuillez réessayer",
        };
    }

    //set cookies to allow access to confirmation page
    const cookieStore = await cookies()
    cookieStore.set({
        name: "form-submitted",
        value: "true",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:"lax",
        maxAge: 60,
        path: "/confirmation",
    });

    // redirect to confirmation page
    redirect("/confirmation")
}