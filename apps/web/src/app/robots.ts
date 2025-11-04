import { ROUTES } from "@/shared/consts";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            disallow: [
                ROUTES.PROFILE,
                ROUTES.DIET,
                ROUTES.HISTORY
            ],
        },
        sitemap: "https://pomelo.colorbit.ru" + "/sitemap.xml",
    };
}
