import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';

export function proxyMiddlewareFactory(target: string) {
    return createProxyMiddleware({
        target,
        // changeOrigin: true,
        ignorePath: true,
        xfwd      : true,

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
