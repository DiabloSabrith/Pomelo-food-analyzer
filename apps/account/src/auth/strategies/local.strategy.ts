import { AuthService } from "@account/auth/auth.service";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy, 'local') {
    constructor(
        private readonly authService: AuthService,
    ) {
        super();
    }

    async validate(email: string, password: string) {
        const user = await this.authService.validateUser({email, password});

        if (!user) throw new UnauthorizedException();

        return user;
    }
}