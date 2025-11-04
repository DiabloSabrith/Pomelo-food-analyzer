import { RefreshTokenRepository, GuestRepository } from "@account/auth/repositories";
import { JwtRefreshStrategy, JwtStrategy, LocalStrategy, GoogleStrategy } from "@account/auth/strategies";
import { EventsModule } from "@account/events/events.module";
import { UserModule } from "@account/user/user.module";
import { Module } from '@nestjs/common';
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
    imports    : [
        JwtModule.register({}),
        EventsModule,
        PassportModule,
        UserModule,
    ],
    providers  : [
        AuthService,
        RefreshTokenRepository,
        GuestRepository,
        LocalStrategy,
        JwtStrategy,
        JwtRefreshStrategy,
        GoogleStrategy,
    ],
    controllers: [AuthController],
    exports    : [AuthService],
})
export class AuthModule {
}
