import type { Metadata } from "next";
import {DM_Sans, Space_Grotesk} from "next/font/google";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

import "./globals.css";

import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const fontHeading = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
    display: "swap"
});

const fontBody = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans",
    style: ["normal", "italic"],
    display: "swap"
})

export const metadata: Metadata = {
    metadataBase: new URL("https://www.arboml.ca"),
    title : {
        default: "\"Services arboricoles sur la Rive-Sud de Montréal | ArboML",
        template: "%s | ArboML",
    },
    description: "ArboML offre des services d’élagage, d’abattage et d’entretien des arbres sur la Rive-Sud de Montréal. Découvrez nos services et les municipalités desservies.",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="fr-CA">
      <body className={`${fontHeading.variable} ${fontBody.variable} bg-surface text-on-surface antialiased`}>
        <Header />
        <main className="w-full pt-20 bg-surface">
            {children}
            <ScrollToTop />
            <Analytics />
            <SpeedInsights />
        </main>
        <Footer />
      </body>
    </html>
  );
}
