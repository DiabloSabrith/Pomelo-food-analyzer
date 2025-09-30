import { ServiceUnavailableException } from "@nestjs/common";
import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';
import { IncomingMessage, ServerResponse } from 'http';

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

            // Send 502 error if can't proxy request to microservice
            error: (err: Error, req: IncomingMessage, res: ServerResponse) => {
                if (!res.headersSent) {
                    res.writeHead(502, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({
                        statusCode: 502,
                        error: err,
                        message: "Сервис временно недоступен. Пожалуйста, попробуйте позже"
                    }));
                }
            },
        },
    });
}
