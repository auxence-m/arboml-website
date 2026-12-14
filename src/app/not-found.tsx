import Link from 'next/link'
import {ArrowRight, Images, Mail, MapPin, Phone, Trees} from "lucide-react";

const navigation = [
    {
        name: "Nos Services",
        href: "/services",
        description: "Abattage, élagage, haubanage, plantation diagnostic",
        icon: Trees,
    },
    {
        name: "Territoires desservis",
        href: "/territoires",
        description: "Toutes les municipalités desservis sur la Rive-Sud",
        icon: MapPin,
    },
    {
        name: "Galerie",
        href: "/galerie",
        description: "Nos réalisations sur le terrain en images",
        icon: Images,
    },
    {
        name: "Contact",
        href: "/contact",
        description: "Parler à un arboriste certifié",
        icon: Mail,
    },
] as const;

const contactDetails = [
    {
        label: "Téléphone",
        value: "(514) 442-8299",
        href: "tel:+15144428299",
        icon: Phone,
    },
    {
        label: "Courriel",
        value: "info@arboml.ca",
        href: "mailto:info@arboml.ca",
        icon: Mail,
    },
    {
        label: "Territoire",
        value: "Rive-Sud Montréal",
        href: null,
        icon: MapPin,
    },
] as const;

export default function NotFound() {
    return (
        <div className="w-full min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] overflow-hidden bg-surface py-16 lg:py-28">
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-stretch gap-6 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 lg:col-span-7 pr-0 lg:pr-8">
                    <div className="inline-flex items-center w-fit gap-1 px-2 py-1 bg-surface-container text-primary  shadow-sm">
                        <span className="size-2 rounded-full bg-secondary animate-pulse"/>
                        <span className="font-headline text-[11px] uppercase tracking-widest font-bold">
                            Erreur 404 • Page introuvable
                        </span>
                    </div>

                    <h1 className="font-headline text-[40px] lg:text-6xl uppercase tracking-tight text-primary leading-[1.15] font-bold ">
                        Cette branche ne mène nulle part
                    </h1>

                    <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed text-pretty font-medium">
                        La page que vous recherchez a peut-être été déplacée, élaguée ou
                        n’existe plus sur notre site.
                    </p>
                    <p className="font-body text-[15px] leading-6 text-pretty text-on-surface-variant max-2w-xl">
                        Retournez à l’accueil pour découvrir nos services d’abattage, d’élagage et
                        d’entretien d’arbres sur la Rive-Sud de Montréal,
                        ou demandez directement une estimation gratuite.
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                        <Link href="/" className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed font-headline text-sm leading-5 font-semibold uppercase tracking-wider shadow-sm transition-all duration-300 transform hover:-translate-y-0.5 ">
                            <span className="text-pretty" >Retourner à l’accueil</span>
                            <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                        </Link>
                        <Link href="/contact" className="inline-flex items-center justify-center md:ml-auto gap-2 px-7 py-4 bg-surface-container hover:bg-surface-container-high text-primary font-headline text-sm leading-5 font-semibold uppercase tracking-wider transition-all duration-300 border border-outline-variant/60">
                            <span className="text-pretty">Demander une soumission gratuite</span>
                            <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                        </Link>
                    </div>

                    <dl className="grid w-full grid-cols-1 gap-4 bg-surface-container-low/60 p-4 sm:grid-cols-3 border border-outline-variant/60">
                        {contactDetails.map(({ label, value, href, icon: Icon }) => (
                            <div key={label} className="relative pl-7">
                                <dt className="text-xs leading-4 font-semibold font-headline tracking-wider text-secondary uppercase">
                                    <Icon size={20} aria-hidden="true" className="absolute top-1/2 left-0 -translate-y-1/2"/>
                                    {label}
                                </dt>
                                <dd className="text-sm leading-5 font-medium font-body text-on-surface-variant tabular-nums">
                                    {href ? (
                                        <a href={href} className="transition-colors duration-300 hover:text-primary">
                                            {value}
                                        </a>
                                    ) : (
                                        value
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="overflow-hidden border border-outline-variant/40 bg-surface-container-lowest shadow-sm lg:col-span-5">
                    <div className="relative bg-primary p-8 text-secondary-fixed">
                        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-on-primary opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 0L100 100M20 0L100 80M0 20L80 100" fill="none" stroke="currentColor" strokeWidth="0.6"/>
                        </svg>
                        <p className="relative text-xs leading-4 font-bold font-headline tracking-widest uppercase">
                            Code d’erreur
                            <span className="mt-1 block text-6xl leading-none tracking-tight tabular-nums">
                                404
                            </span>
                        </p>
                    </div>

                    <nav className="px-6 pt-6 pb-2">
                        <h2 id="destinations-heading" className="text-xs leading-4 font-bold tracking-widest text-secondary uppercase">
                            Pages les plus consultées
                        </h2>
                        <ul className="divide-y divide-outline-variant/40">
                            {navigation.map(({ name, href, description, icon: Icon }) => (
                                <li key={href}>
                                    <Link href={href} className="group flex items-center gap-4 py-4">
                                        <span className="flex size-10 shrink-0 items-center justify-center bg-surface-container-low text-primary transition-colors duration-300 group-hover:bg-secondary-fixed group-hover:text-on-secondary-fixed">
                                            <Icon size={20} aria-hidden="true" />
                                        </span>
                                        <span className="flex-1">
                                            <span className="block text-xl leading-7 font-semibold font-headline tracking-tight text-primary transition-colors duration-300 group-hover:text-secondary">
                                                {name}
                                            </span>
                                            <span className="block text-sm font-body leading-5 text-on-surface-variant">
                                                {description}
                                            </span>
                                        </span>
                                        <ArrowRight aria-hidden="true" className="shrink-0 text-outline transition duration-300 ease-out group-hover:translate-x-1 group-hover:text-secondary"/>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
}