"use server";

import {z} from "zod";
import {redirect} from "next/navigation";
import {cookies} from "next/headers";
import {sendContactEmails} from "@/lib/emails";
import {ContactFormState} from "@/lib/types";
import {contactFormSchema} from "@/lib/validation";

export async function submitForm(previousState: ContactFormState, formData: FormData):Promise<ContactFormState> {
    // Bot detected — silently ignore
    if (formData.get("contactWebsite")) {
        redirect("/")
    }

    const validation= contactFormSchema.safeParse({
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

    if (!validation.success) {
        const  fieldErrors  = z.flattenError(validation.error).fieldErrors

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
        await sendContactEmails(validation.data);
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