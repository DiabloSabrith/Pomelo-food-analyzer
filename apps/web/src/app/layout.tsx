import 'reflect-metadata'; // polifill
import { AppProvider } from "@/app/_/providers/AppProvider";
import { initializeMobx } from "@/shared/lib/mobx";
import { YandexMetrikaLoader } from "@/shared/yandex-metrika";
import { Layout } from "@/widgets/layout";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { Metadata } from 'next';
import './_/styles/globals.scss';
import { Inter, Nunito } from "next/font/google";
import { ReactNode } from "react";
import { twJoin } from "tailwind-merge";

if (typeof window !== 'undefined') {
    initializeMobx();
}

const inter = Inter({
    variable: "--font-inter",
    subsets : ["latin", "cyrillic"],
});

const nunito = Nunito({
    variable: "--font-nunito",
    subsets : ["latin", "cyrillic"],
});

export const metadata: Metadata = {
    title      : {
        template: '%s | Pomelo - анализ состава продуктов',
        default: 'Pomelo - анализ состава продуктов'
    },
    description: 'Приложение для анализа состава продуктов! Сфотографируйте этикетку и получите подробный отчёт о составе и вредности продукта прямо в магазине.',
    keywords   : ['анализ состава продуктов', 'анализ состава', 'анализ состава еды', 'анализ состава продуктов питания', 'анализ состава еды онлайн', 'анализ состава еды приложение', 'анализ состава еды сайт', 'анализ состава еды бесплатно', 'анализ состава еды бесплатно онлайн', 'анализ добавок', 'Е добавки', ' Е добавки'],
};

// Enable PPR to prerender static parts of dynamic pages
export const experimental_ppr = true;

export default function RootLayout({
    children,
}: { children: ReactNode }) {
    return (
        <html lang="ru" className={twJoin(
            inter.variable,
            nunito.variable,
        )}>
        <body className={`antialiased light bg-layout`}>

        <YandexMetrikaLoader />

        <AppProvider>
            <Layout>
                {children}
            </Layout>
        </AppProvider>


        </body>
        </html>
    );
}
