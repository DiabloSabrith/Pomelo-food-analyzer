import { Metadata } from "next";

export const generateRegisterMetadata = (): Metadata => {
    return {
        title: "Регистрация | Pomelo",
        description: "Создайте аккаунт, чтобы сохранять результаты сканирования и настраивать диету",
        openGraph: {
            title: "Регистрация | Pomelo",
            description: "Создайте аккаунт, чтобы сохранять результаты сканирования и настраивать диету",
        },
    };
};