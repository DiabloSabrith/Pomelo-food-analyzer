import { AUTH_PROXY } from "@api-gateway/auth/auth.proxy";
import { proxyMiddlewareFactory } from "@api-gateway/common/proxy/proxy-middleware.factory";
import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        for (const route of AUTH_PROXY) {
            consumer
                .apply(proxyMiddlewareFactory(route.target))
                .forRoutes({
                    path: route.path,
                    method: RequestMethod.ALL
                });
        }
    }
}
