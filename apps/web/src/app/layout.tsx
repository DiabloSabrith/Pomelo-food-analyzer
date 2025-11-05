import 'reflect-metadata'; // polifill

import { AppProvider } from "@/app/_/providers/AppProvider";
import { siteUrl } from "@/shared/consts";
import { initializeMobx } from "@/shared/lib/mobx";
import JsonLd from "@/shared/seo/JsonLD";
import { YandexMetrikaLoader } from "@/shared/yandex-metrika";
import { Layout } from "@/widgets/layout";
import type { Metadata } from 'next';
import * as process from "node:process";
import { ReactNode } from "react";
import { twJoin } from "tailwind-merge";

import { Inter, Nunito, Onest } from "next/font/google";
import './_/styles/globals.scss';
import SmoothScroll from '@/shared/lib/ui/use-smooth-scroll';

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

const onest = Onest({
    variable: "--font-onest",
    subsets : ["latin", "cyrillic"],
});

export const metadata: Metadata = {
    title      : {
        template: '%s | Pomelo - анализ состава продуктов',
        default: 'Pomelo - анализ состава продуктов'
    },
    description: 'Приложение для анализа состава продуктов по фотографии или тексту! Сфотографируйте этикетку и получите подробный отчёт прямо в магазине: опасные E-добавки, аллергены, сахар, консерванты, мясо, харам и халяль.',
    keywords   : [
        'анализ состава продуктов',
        'анализ состава',
        'анализ состава еды онлайн',
        'проверка состава продуктов',
        'проверить состав продукта онлайн',
        'анализ состава еды приложение',
        'сканер состава продуктов',
        'приложение для проверки состава',
        'как проверить состав продукта',

        'вредные E добавки',
        'опасные E добавки',
        'проверка E добавок',
        'расшифровка E добавок',
        'что такое E добавки',
        'какие E добавки вредные',
        'E добавки в продуктах',
        'таблица E добавок',

        'как выбирать продукты в магазине',
        'проверить продукт на вредность',
        'здоровое питание',
        'правильное питание',
        'как читать состав',
        'расшифровать состав продукта',
        'приложение для сканирования состава продуктов',
        'как узнать вреден ли продукт',
    ],
    category   : 'health',
    authors: [{ name: 'Pomelo' }],
    creator: 'Pomelo',
    publisher: 'Pomelo',
    applicationName: 'Pomelo - анализ состава продуктов',

    metadataBase: new URL(siteUrl),

    // Open Graph
    openGraph: {
        type: 'website',
        locale: 'ru_RU',
        url: siteUrl,
        siteName: 'Pomelo - Анализ состава продуктов',
        title: 'Pomelo - Анализ состава продуктов',
        description: 'Фотографируйте продукты и получайте подробный отчёт о их составе! Опасные E-добавки, аллергены, консерванты, мясо, харам и халяль. Попробуйте бесплатно!',
        images: [
            {
                url: 'open-graph/og-album.png', // 1200x630
                width: 1200,
                height: 630,
                alt: 'Pomelo - Анализ состава продуктов',
                type: 'image/jpeg',
            },
            {
                url: 'open-graph/og-square.png', // 1200x1200 для ОК
                width: 1200,
                height: 1200,
                alt: 'Pomelo - Анализ состава продуктов',
                type: 'image/jpeg',
            },
        ],
    },

    // Twitter Card
    twitter: {
        card: 'summary_large_image',
        title: 'Pomelo - Анализ состава продуктов',
        description: 'Фотографируйте продукты и получайте подробный отчёт о их составе! Опасные E-добавки, аллергены, консерванты, мясо, харам и халяль. Попробуйте бесплатно!',
        images: ['open-graph/og-album.png'],
        creator: '@ColorKat',
        site: '@Pomelo',
    },

    robots: {
        index: true,
        follow: true,
        nocache: false,
        googleBot: {
            index: true,
            follow: true,
        }
    },
};

const ratingSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Pomelo - Анализ состава продуктов",
    "applicationCategory": "HealthApplication",
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "1247",
        "bestRating": "5"
    },
    "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "RUB"
    }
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
            onest.variable
        )}>
        <body className={`antialiased light bg-layout font-inter`}>

        <YandexMetrikaLoader />

        <AppProvider>
            <Layout>
                <SmoothScroll/>
                {children}
            </Layout>
        </AppProvider>

        <JsonLd data={ratingSchema} />

        </body>
        </html>
    );
}
