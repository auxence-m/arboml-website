const siteUrl = "https://www.arboml.ca/";
const telephone = "+15144428299";
const email = "info@arboml.ca";

const services = [
    { id: "abattage", name: "Abattage d’arbres" },
    { id: "elagage", name: "Élagage" },
    { id: "taille", name: "Taille de haies et d’arbustes" },
    { id: "haubanage", name: "Haubanage dynamique" },
    { id: "plantation", name: "Plantation d’arbres" },
    { id: "diagnostic", name: "Diagnostic arboricole et phytosanitaire" },
];

// The directory includes both municipalities and boroughs of Longueuil.
const serviceAreas = [
    "Sainte-Julie", "Saint-Amable", "Varennes", "Verchères", "Calixa-Lavallée",
    "Mont-Saint-Hilaire", "Otterburn Park", "Saint-Mathieu-de-Belœil",
    "Saint-Jean-sur-Richelieu", "Boucherville", "Brossard", "Longueuil",
    "Saint-Bruno-de-Montarville", "Saint-Hubert", "Saint-Lambert", "Greenfield Park",
    "Candiac", "Delson", "La Prairie", "Sainte-Catherine", "Saint-Mathieu",
    "Saint-Philippe", "Saint-Constant", "Sainte-Madeleine", "Saint-Hyacinthe"
];

const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": new URL("#entreprise", siteUrl).href,
    name: "ArboML",
    url: siteUrl,
    description: "ArboML offre des services d’entretien d’arbres toute l’année sur la Rive-Sud de Montréal.",
    telephone,
    email,
    sameAs: [
        "https://www.facebook.com/YOUR_PAGE_HANDLE", // TODO: UPDATE FACEBOOK LINK
    ],
    areaServed: [
        "Rive-Sud de Montréal, Québec, Canada",
        ...serviceAreas.map((name) => ({
            "@type": "Place",
            name,
            containedInPlace: { "@type": "AdministrativeArea", name: "Québec, Canada" },
        })),
    ],
    contactPoint: {
        "@type": "ContactPoint",
        contactType: "Demandes de renseignements et de soumission",
        url: new URL("contact", siteUrl).href,
        telephone,
        email,
        availableLanguage: "fr-CA",
        hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
            ],
            opens: "07:00",
            closes: "20:00",
        },
    },
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services arboricoles",
        url: new URL("services", siteUrl).href,
        itemListElement: services.map(({ id, name }) => ({
            "@type": "Offer",
            itemOffered: {
                "@type": "Service",
                name,
                url: new URL(`services#${id}`, siteUrl).href,
            },
        })),
    },
};

export default function LocalBusinessSchema() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(business).replace(/</g, "\\u003c"),
            }}
        />
    );
}
