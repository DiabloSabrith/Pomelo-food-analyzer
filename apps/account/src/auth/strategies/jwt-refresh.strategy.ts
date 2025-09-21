import { AuthService } from "@account/auth/auth.service";
import { JwtRefreshPayload } from "@account/auth/interfaces/jwt-refresh-payload.interface";
import { getJwtRefreshConfig } from "@account/configs/jwt-refresh.config";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Request } from "express";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(
        private readonly configService: ConfigService,
        private readonly authService: AuthService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => {
                    return request.cookies?.refresh_token ?? ExtractJwt.fromAuthHeaderAsBearerToken()(request);
                }
            ]),
            // jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey      : getJwtRefreshConfig(configService).secret,
            passReqToCallback: true,
        });
    }

    async validate(req, payload: JwtRefreshPayload) {
        const refreshToken = req.cookies?.refresh_token;

        const userWithRefreshToken = await this.authService.validateUserByRefreshToken(
            refreshToken,
            payload.sub,
        );

        if (!userWithRefreshToken) throw new UnauthorizedException('Invalid refresh token');

        return userWithRefreshToken;
    }
}