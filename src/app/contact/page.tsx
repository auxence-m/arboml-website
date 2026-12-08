import ContactHero from "@/components/contact/ContactHero";
import {Metadata} from "next";
import ContactMain from "@/components/contact/ContactMain";

export const metadata: Metadata = {
    title: "Contact et demande de soumission",
    description: "Vous avez un projet d’entretien d’arbres sur la Rive-Sud de Montréal? Décrivez vos besoins dans le formulaire ou appelez ArboML au 514 442-8299.",
    alternates: {
        canonical: "/contact",
    },
};

export default function Contact() {
    return (
        <div>
            <ContactHero />
            <ContactMain />
        </div>
    );
}