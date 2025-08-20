import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';

export function proxyMiddlewareFactory(target: string) {
    return createProxyMiddleware({
        target,
        xfwd        : true, // Add x-forwarded-for header
        changeOrigin: true,
        // ignorePath: true, // Set target url with path manually (conflicts with query params)

        followRedirects: false,

        /**
         * Fix bodyParser.
         * Proxy doesn't work when nestjs bodyParser = true.
         * But we can't disable it.
         * But fixRequestBody can fix this problem
         **/
        on: {
            proxyReq: fixRequestBody,
        },
    });
}
