import { ROUTES, siteUrl } from "@/shared/consts";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const buildDate = process.env.BUILD_DATE
        ? new Date(process.env.BUILD_DATE)
        : new Date();

    return [
        {
            url: `${siteUrl}${ROUTES.HOME}`,
            lastModified: buildDate,
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${siteUrl}${ROUTES.MENU}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_LOGIN}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_REGISTER}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_RESET_PASSWORD}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.AUTH_TERMS}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.2,
        },
        {
            url: `${siteUrl}${ROUTES.DIET}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${siteUrl}${ROUTES.GLOSSARY}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${siteUrl}${ROUTES.HELP}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${siteUrl}${ROUTES.HISTORY}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.2,
        },
        {
            url: `${siteUrl}${ROUTES.PROFILE}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${siteUrl}${ROUTES.SCANNER}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${siteUrl}${ROUTES.SUBSCRIPTION}`,
            lastModified: buildDate,
            changeFrequency: "monthly",
            priority: 0.6,
        },
    ];
}
