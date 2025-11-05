import { ROUTES, siteUrl } from "@/shared/consts";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2025-11-03");

  return [
    {
      url: `${siteUrl}${ROUTES.HOME}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}${ROUTES.MENU}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}${ROUTES.SCANNER}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}${ROUTES.GLOSSARY}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}${ROUTES.HELP}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}${ROUTES.SUBSCRIPTION}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}${ROUTES.AUTH_TERMS}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteUrl}${ROUTES.AUTH_LOGIN}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${siteUrl}${ROUTES.AUTH_REGISTER}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${siteUrl}${ROUTES.AUTH_RESET_PASSWORD}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.1,
    },
  ];
}
