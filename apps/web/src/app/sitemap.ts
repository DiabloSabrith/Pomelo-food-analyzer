import { ROUTES, siteUrl } from "@/shared/consts";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: `${siteUrl}${ROUTES.HOME}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${siteUrl}${ROUTES.MENU}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_LOGIN}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_REGISTER}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_RESET_PASSWORD}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_TERMS}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.2,
        },
        {
            url: `${siteUrl}${ROUTES.DIET}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${siteUrl}${ROUTES.GLOSSARY}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${siteUrl}${ROUTES.HELP}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${siteUrl}${ROUTES.HISTORY}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.2,
        },
        {
            url: `${siteUrl}${ROUTES.PROFILE}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.SCANNER}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${siteUrl}${ROUTES.SUBSCRIPTION}`,
            lastModified: new Date("2025-11-03"),
            changeFrequency: "monthly",
            priority: 0.6,
        },
    ];
}
