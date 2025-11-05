import type { NextConfig } from 'next';
import { NextJsWebpackConfig } from "next/dist/server/config-shared";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    webpack(config: any) {
        // Grab the existing rule that handles SVG imports
        const fileLoaderRule = config.module.rules.find((rule: any) =>
            rule.test?.test?.('.svg')
        );

        config.module.rules.push(
            // Reapply the existing rule, but only for svg imports ending in ?url
            {
                ...fileLoaderRule,
                test: /\.svg$/i,
                resourceQuery: /url/, // *.svg?url
            },
            // Convert all other *.svg imports to React components
            {
                test: /\.svg$/i,
                issuer: fileLoaderRule.issuer,
                resourceQuery: {
                    not: [...fileLoaderRule.resourceQuery.not, /url/],
                }, // exclude if *.svg?url
                use: ['@svgr/webpack'],
            }
        );

        // Modify the file loader rule to ignore *.svg, since we have it handled now.
        fileLoaderRule.exclude = /\.svg$/i;

        return config;
    },
    devIndicators: {
        position: 'top-right',
    },
    // transpilePackages: [
    //     '@app/config',
    //     '@app/contracts',
    //     '@app/interfaces',
    // ],
    experimental: {
        optimizePackageImports: ['react-icons'],
        ppr: 'incremental',
    },
    // turbopack: {
    //     root: '../../'
    // },
    // webpack(config) {
    //     // Добавляем корень монорепозитория в пути разрешения модулей
    //     config.resolve.modules.push(path.resolve(__dirname, '../..'));
    //
    //     // Применяем пути из корневого tsconfig.json
    //     const paths = rootTSConfig.compilerOptions.paths;
    //     for (const alias in paths) {
    //         const aliasPath = paths[alias][0]; // Берем первый путь из массива
    //         config.resolve.alias[alias.replace('/*', '')] = path.resolve(
    //             __dirname,
    //             '../..',
    //             aliasPath.replace('/*', '')
    //         );
    //     }
    //
    //     return config;
    // },
    /* config options here */
    // async rewrites() {
    //     return [
    //         {
    //             source: '/api/:path*',
    //             destination: 'http://localhost:3000/:path*', // Matched parameters can be used in the destination
    //         },
    //     ]
    // },
    images: {
        remotePatterns: [
            // Google auth avatars
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            },
        ],
    },
};

const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
    // enabled: true
});

module.exports = withBundleAnalyzer(nextConfig);
