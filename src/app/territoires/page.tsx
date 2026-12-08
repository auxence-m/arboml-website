import {Metadata} from "next";
import CitiesHero from "@/components/cities/CitiesHero";
import CitiesDirectory from "@/components/cities/CitiesDirectory";
import CitiesCTA from "@/components/cities/CitiesCTA";
import CitiesFAQ from "@/components/cities/CitiesFAQ";


export const metadata: Metadata = {
    title: "Villes desservies sur la Rive-Sud de Montréal",
    description: "Vous cherchez des services arboricoles à Boucherville, à Longueuil, à Brossard? Consultez la liste des municipalités qu’ArboML dessert sur la Rive-Sud de Montréal.",
    alternates: {
        canonical: "/territoires",
    },
};


export default function Territoires() {
    return (
        <div>
            <CitiesHero />
            <CitiesDirectory />
            <CitiesCTA />
            <CitiesFAQ />
        </div>
    )
}