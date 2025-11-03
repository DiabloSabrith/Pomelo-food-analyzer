import { ROUTES } from "@/shared/consts";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: [
                ROUTES.HOME,
                ROUTES.AUTH_LOGIN,
                ROUTES.AUTH_REGISTER,
                ROUTES.SCANNER,
                ROUTES.AUTH_RESET_PASSWORD,
                ROUTES.MENU,
                ROUTES.AUTH_TERMS,
                ROUTES.GLOSSARY,
                ROUTES.HELP,
            ],
            disallow: [
                ROUTES.PROFILE,
                ROUTES.DIET,
                ROUTES.HISTORY,
                ROUTES.SUBSCRIPTION,
            ],
        },
        sitemap: "https://pomelo.colorbit.ru" + "/sitemap.xml",
    };
}
