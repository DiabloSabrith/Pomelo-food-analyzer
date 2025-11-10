module.exports = [
  {
    urlPattern: /\.(?:png|jpg|jpeg|svg|webp)$/,
    handler: 'CacheFirst',
    options: {
      cacheName: 'images',
      expiration: {
        maxEntries: 20,
        maxAgeSeconds: 60 * 60, // 1 hour
      },
    },
  },
  {
    urlPattern: /\.(?:js|css)$/,
    handler: 'StaleWhileRevalidate', 
    options: {
      cacheName: 'static-assets',
      expiration: {
        maxEntries: 20,
        maxAgeSeconds: 60 * 60, // 1 hour
      },
    },
  },
  {
    urlPattern: /\/_next\/static\/.*/,
    handler: 'StaleWhileRevalidate',
    options: {
      cacheName: 'next-static',
      expiration: {
        maxEntries: 10,
        maxAgeSeconds: 60 * 60, // 1 hour
      },
    },
  }
];