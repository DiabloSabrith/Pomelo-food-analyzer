import type { Metadata } from 'next';
import './_/styles/globals.css';
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
    title      : 'Pomelo - анализ состава продуктов',
    description: 'Приложение для анализа состава продуктов! Сфотографируйте этикетку и получите подробный отчёт о составе и вредности продукта прямо в магазине.',
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="ru" className={inter.variable}>
        <body className={`antialiased`}>
            {children}
        </body>
        </html>
    );
}
