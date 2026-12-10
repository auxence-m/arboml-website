import type { MetadataRoute } from "next";

const siteUrl = "https://www.arboml.ca";
const publicRoutes = [
    "/",
    "/services",
    "/territoires",
    "/galerie",
    "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
    return publicRoutes.map((path) => ({
        url: new URL(path, siteUrl).href,
    }));
}
