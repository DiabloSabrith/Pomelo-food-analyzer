import { ROUTES } from "@/shared/consts";
import { Metadata } from "next";

export const generateRegisterMetadata = (): Metadata => {
    return {
        title: "Регистрация",
        description: "Создайте аккаунт в Pomelo, чтобы сохранять результаты сканирования продуктов и настраивать свою диету",
        openGraph: {
            title: "Регистрация | Pomelo - анализ состава продуктов",
            description: "Создайте аккаунт, чтобы сохранять результаты сканирования и настраивать диету",
        },
        alternates: {
            canonical: ROUTES.AUTH_REGISTER,
        },
    };
};