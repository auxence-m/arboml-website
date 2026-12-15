"use client"

import Image from "next/image";
import Link from "next/link";
import {CloseButton, Popover, PopoverBackdrop, PopoverButton, PopoverPanel} from '@headlessui/react'
import {useSelectedLayoutSegment} from "next/navigation";
import {Phone, PhoneCall} from "lucide-react";
import {navigationLinks} from "@/lib/utils";

function HeaderLogo() {
    return (
        <div className="flex">
            <Link aria-label="arboml logo" className="flex items-center gap-2 focus:outline-none" href="/">
                <Image
                    alt="ARBOML logo"
                    src="/logo.svg"
                    width={1880}
                    height={2000}
                    loading="eager"
                    className="h-10 w-auto"
                />
                <div className="flex flex-col">
                            <span className="font-headline text-xl uppercase tracking-tight text-primary leading-none font-bold mt-1.5">ARBO
                                <span className="text-secondary">ML</span>
                            </span>
                    <span className="font-headline text-[11px] font-semibold tracking-widest text-on-surface-variant uppercase mt-1">Arboriculture • Rive-Sud</span>
                </div>
            </Link>
        </div>
    );
}


export default function Header() {
    const selectedLayoutSegment = useSelectedLayoutSegment();
    const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : "/"

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-surface/90 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <nav aria-label="navigation principale" className="mx-auto hidden lg:flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
                <HeaderLogo />

                <div className="hidden lg:flex gap-6">
                    {navigationLinks.map((item) => (
                        <Link key={item.name} href={item.href}
                              className={`font-headline text-[15px] hover:text-secondary hover:font-bold transition-colors duration-300 ${pathname === item.href ? "text-secondary font-bold underline underline-offset-7 decoration-2" : "text-on-surface-variant font-semibold"}`}>
                            {item.name}
                        </Link>
                    ))}
                </div>
                <div className="hidden lg:flex font-headline text-[15px] font-bold">
                    <Link href="/contact" className="hidden lg:inline-flex items-center justify-center bg-secondary-fixed px-4 py-2 text-center uppercase tracking-wider text-on-secondary-fixed hover:bg-secondary hover:text-surface transition-all duration-300">
                        Demander une soumission gratuite
                    </Link>
                </div>
            </nav>

            <Popover as="div" className="lg:hidden">
                {({open}) => (
                    <div>
                        <PopoverBackdrop transition className="fixed inset-0 z-0 bg-primary/20 transition-opacity duration-300 ease-in-out data-closed:opacity-0"/>
                        <div className="relative bg-surface/90 backdrop-blur-md">
                            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
                                <HeaderLogo />
                                <PopoverButton aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="flex flex-col gap-1.5 items-center justify-center bg-secondary-fixed text-on-secondary-fixed size-10 rounded-lg focus-visible:outline-0">
                                    {/* Top bar */}
                                    <span className={`h-0.75 w-6 bg-current transition-transform duration-300 ease-in-out ${open ? "translate-y-2.25 -rotate-45" : ""}`}/>

                                    {/* Middle bar */}
                                    <span className={`h-0.75 w-6 bg-current transition-opacity duration-300 ease-in-out ${open ? "opacity-0" : "opacity-100"}`}
                                    />

                                    {/* Bottom bar */}
                                    <span className={`h-0.75 w-6 bg-current transition-transform duration-300 ease-in-out ${open ? "-translate-y-2.25 rotate-45" : ""}`}/>
                                </PopoverButton>
                            </div>
                        </div>
                        <div className="absolute inset-x-0 top-full overflow-hidden">
                            <PopoverPanel transition className="h-fit overflow-y-auto border-t border-outline-variant/40 bg-surface px-8 py-6 font-headline transition-transform duration-500 ease-in-out data-closed:-translate-y-full">
                                <nav aria-label="navigation mobile" className="mb-4 flex flex-col gap-4">
                                    {navigationLinks.map((item) => (
                                        <CloseButton key={item.href} as={Link} href={item.href} className={`block rounded-lg text-lg ${pathname === item.href ? "text-secondary font-bold" : "text-on-surface-variant font-semibold"}`}>
                                            {item.name}
                                        </CloseButton>
                                    ))}

                                    <div className="flex flex-col gap-4 border-t border-outline-variant/60 pt-6 mt-2 font-extrabold">
                                        <CloseButton as="a" href="tel:+15144428299" className="flex items-center justify-between px-4 py-3 rounded-sm bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 rounded-sm bg-primary text-secondary-fixed flex items-center justify-center shrink-0">
                                                    <Phone size={20} aria-hidden="true" className="shrink-0" />
                                                </div>
                                                <div className="flex flex-col font-headline"><span
                                                    className="text-xs uppercase tracking-wider text-on-surface-variant">Ligne directe</span>
                                                    <span className="text-base text-primary font-semibold">(514) 442-8299</span>
                                                </div>
                                            </div>
                                            <PhoneCall size={18} aria-hidden="true" className="shrink-0 text-secondary"/>
                                        </CloseButton>
                                        <CloseButton as={Link} href="/contact" className="bg-secondary-fixed px-4 py-4 rounded-sm text-center uppercase tracking-wider text-on-secondary-fixed">
                                            Demander une soumission gratuite
                                        </CloseButton>
                                    </div>
                                </nav>
                            </PopoverPanel>
                        </div>
                    </div>
                )}
            </Popover>
        </header>
    );
}