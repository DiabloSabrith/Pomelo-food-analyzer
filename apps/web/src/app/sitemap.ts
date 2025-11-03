import { ROUTES } from "@/shared/consts";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://pomelo.colorbit.ru";

    return [
        {
            url: `${baseUrl}${ROUTES.HOME}`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${baseUrl}${ROUTES.MENU}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}${ROUTES.AUTH_LOGIN}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}${ROUTES.AUTH_REGISTER}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}${ROUTES.AUTH_RESET_PASSWORD}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}${ROUTES.AUTH_TERMS}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.2,
        },
        {
            url: `${baseUrl}${ROUTES.DIET}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}${ROUTES.GLOSSARY}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}${ROUTES.HELP}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}${ROUTES.HISTORY}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.2,
        },
        {
            url: `${baseUrl}${ROUTES.PROFILE}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}${ROUTES.SCANNER}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}${ROUTES.SUBSCRIPTION}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.6,
        },
    ];
}
