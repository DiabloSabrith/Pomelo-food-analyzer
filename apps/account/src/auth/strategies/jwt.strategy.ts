import { AuthService } from "@account/auth/auth.service";
import { JwtPayload } from "@account/auth/types/jwt-payload.interface";
import { getJwtConfig } from "@account/configs/jwt.config";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Request } from "express";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        private readonly configService: ConfigService,
        private readonly authService: AuthService,
    ) {
        super({
            // jwtFromRequest: ExtractJwt.fromExtractors([
            //     (request: Request) => request.cookies?.Authentication,
            // ]),
            jwtFromRequest:  ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: getJwtConfig(configService).secret
        });
    }

    private static extractJWT(req: Request): string | null {
        if (
            req.cookies &&
            'access_token' in req.cookies &&
            req.cookies.access_token.length > 0
        ) {
            return req.cookies.token;
        }
        return null;
    }

    async validate(payload: JwtPayload) {
        return this.authService.validateUserByJwt(payload)
    }
}