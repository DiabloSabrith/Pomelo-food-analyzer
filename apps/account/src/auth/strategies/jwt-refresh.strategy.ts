import { AuthService } from "@account/auth/auth.service";
import { JwtRefreshPayload } from "@account/auth/types/jwt-refresh-payload.interface";
import { getJwtRefreshConfig } from "@account/configs/jwt-refresh.config";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(
        private readonly configService: ConfigService,
        private readonly authService: AuthService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: getJwtRefreshConfig(configService).secret,
            passReqToCallback: true,
        });
    }

    async validate(req, payload: JwtRefreshPayload) {
        const refreshToken = ExtractJwt.fromAuthHeaderAsBearerToken()(req) || '';
        const userWithRefreshToken = await this.authService.validateUserByRefreshToken(
            refreshToken,
            payload.sub,
        )

        if (!userWithRefreshToken) throw new UnauthorizedException('Invalid refresh token');

        return userWithRefreshToken;
    }
}