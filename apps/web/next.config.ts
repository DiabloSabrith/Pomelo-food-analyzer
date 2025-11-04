 import type { NextConfig } from 'next';
const path = require('path');

const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
  fallbacks: {
    document: '/caching-fallback/fallback.html',
  },
  runtimeCaching: require(path.join(process.cwd(), 'app/-/caching/runtime-caching.js')),
});

const nextConfig: NextConfig = {
    reactStrictMode: true,
    webpack(config) {
        const fileLoaderRule = config.module.rules.find((rule) =>
            rule.test?.test?.('.svg')
        );

        config.module.rules.push(
            {
                ...fileLoaderRule,
                test: /\.svg$/i,
                resourceQuery: /url/,
            },
            {
                test: /\.svg$/i,
                issuer: fileLoaderRule.issuer,
                resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] },
                use: ['@svgr/webpack'],
            }
        );

        fileLoaderRule.exclude = /\.svg$/i;
        return config;
    },
    devIndicators: {
        position: 'top-right',
    },
    experimental: {
        optimizePackageImports: ['react-icons'],
        ppr: 'incremental',
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            },
        ],
    },
};

const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
});

// ВАЖНО: ТОЛЬКО ОДИН module.exports И ПРАВИЛЬНЫЙ ПОРЯДОК
module.exports = withBundleAnalyzer(withPWA(nextConfig));