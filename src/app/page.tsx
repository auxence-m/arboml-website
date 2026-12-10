import Hero from "@/components/homepage/Hero";
import WhyArboML from "@/components/homepage/WhyArboML";
import HomeCTA from "@/components/homepage/HomeCTA";
import ServicesList from "@/components/homepage/ServicesList";
import AreasOverview from "@/components/homepage/AreasOverview";
import FAQuestions from "@/components/homepage/FAQuestions";
import {Metadata} from "next";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

export const metadata: Metadata = {
    title: {
        absolute: "Élagage et abattage d’arbres sur la Rive-Sud de Montréal | ArboML",
    },
    description: "ArboML offre des services d’élagage, d’abattage d’arbres et de taille de haies et d'arbustes à Boucherville, à Longueuil et ailleurs sur la Rive-Sud de Montréal. Demandez une soumission.",
    alternates: {
        canonical: "/",
    },
}

export default function Home() {
    return (
        <div>
            <LocalBusinessSchema />
            <Hero />
            <ServicesList />
            <WhyArboML />
            <AreasOverview />
            <HomeCTA />
            <FAQuestions />
        </div>
    );
}
