import { RefreshTokenRepository } from "@account/auth/refresh-token.repository";
import { GoogleStrategy } from "@account/auth/strategies/google.strategy";
import { JwtRefreshStrategy } from "@account/auth/strategies/jwt-refresh.strategy";
import { JwtStrategy } from "@account/auth/strategies/jwt.strategy";
import { LocalStrategy } from "@account/auth/strategies/local.strategy";
import { UserModule } from "@account/user/user.module";
import { UserRepository } from "@account/user/user.repository";
import { Module } from '@nestjs/common';
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
    imports: [
        JwtModule.register({}),
        PassportModule,
        UserModule,
    ],
    providers: [
        AuthService,
        UserRepository,
        RefreshTokenRepository,
        LocalStrategy,
        JwtStrategy,
        JwtRefreshStrategy,
        GoogleStrategy,
    ],
    controllers: [AuthController],
    exports: [AuthService],
})
export class AuthModule {}
