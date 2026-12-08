import {Metadata} from "next";
import GalleryItems from "@/components/gallery/GalleryItems";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryCTA from "@/components/gallery/GalleryCTA";
import WorkTimeline from "@/components/gallery/WorkTimeline";

export const metadata: Metadata = {
    title: "Nos travaux arboricoles sur la Rive-Sud en images",
    description: "Découvrez en photos les travaux d’élagage, d’abattage d’arbres et de taille réalisés par ArboML sur la Rive-Sud de Montréal.",
    alternates: {
        canonical: "/galerie",
    },
};

export default function Galerie() {
    return (
        <div>
            <GalleryHero />
            <GalleryItems />
            <GalleryCTA />
            <WorkTimeline />
        </div>
    )
}