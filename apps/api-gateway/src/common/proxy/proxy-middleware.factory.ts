import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';

export function proxyMiddlewareFactory(target: string) {
    return createProxyMiddleware({
        target,
        xfwd        : true, // Add x-forwarded-for header
        ignorePath: true, // Set target url with path manually
        changeOrigin: true,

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
