import ServicesHero from "@/components/services/ServicesHero";
import ServicesDetails from "@/components/services/ServicesDetails";
import ServicesCTA from "@/components/services/ServicesCTA";
import {Metadata} from "next";
import ServicesAreas from "@/components/services/ServicesAreas";

export const metadata: Metadata = {
    title: "Services arboricoles sur la Rive-Sud de Montréal",
    description: "Élagage, abattage d’arbres, taille et diagnostic arboricole sur la Rive-Sud de Montréal. Découvrez chaque service et trouvez celui qui répond à vos besoins.",
    alternates: {
        canonical: "/services",
    },
};

export default function Services() {
    return (
        <div>
            <ServicesHero />
            <ServicesDetails />
            <ServicesCTA />
            <ServicesAreas />
        </div>
    );
}