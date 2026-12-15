import type { MetadataRoute } from "next";

const siteUrl = "https://www.arboml.ca";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                // Search engines, gallery media and Google Search Console
                userAgent: [
                    "Googlebot",
                    "Googlebot-Image",
                    "Googlebot-Video",
                    "Google-InspectionTool",
                    "bingbot",
                    "Applebot",
                    "DuckDuckBot",
                ],
                allow: "/",
            },
            {
                // AI search and citations
                userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
                allow: "/",
            },
            {
                // Google-Extended also covers grounding outside Google Search.
                userAgent: ["GPTBot", "ClaudeBot", "Applebot-Extended", "Google-Extended"],
                disallow: "/",
            },
            { userAgent: "*", disallow: "/" },
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
