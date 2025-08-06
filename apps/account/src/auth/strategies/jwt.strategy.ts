import { AuthService } from "@account/auth/auth.service";
import { JwtPayload } from "@account/auth/interfaces/jwt-payload.interface";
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
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => {
                    return request.cookies?.access_token ?? ExtractJwt.fromAuthHeaderAsBearerToken()(request);
                }
            ]),
            // jwtFromRequest:  ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: getJwtConfig(configService).secret
        });
    }

    async validate(payload: JwtPayload) {
        return this.authService.validateUserByJwt(payload)
    }
}