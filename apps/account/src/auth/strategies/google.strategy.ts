import { AuthService } from "@account/auth/auth.service";
import { getGoogleAuthConfig } from "@account/configs/google-auth.config";
import { Injectable } from '@nestjs/common';
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from '@nestjs/passport';
import { Profile } from "passport";
import { Strategy, VerifyCallback } from 'passport-google-oauth2';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(
        private readonly configService: ConfigService,
        private readonly authService: AuthService,
    ) {
        const config = getGoogleAuthConfig(configService);
        super({
            clientID    : config.clientID,
            clientSecret: config.clientSecret,
            callbackURL : config.callbackURL,
            scope       : ['profile', 'email'],
        });
    }

    async validate(
        _accessToken: string,
        _refreshToken: string,
        profile: Profile,
        done: VerifyCallback,
    ): Promise<any> {
        const { id, displayName, emails, photos } = profile;

        const user = await this.authService.validateUserByOAuth({
            provider: 'google',
            providerId: id,
            email: emails?.[0].value ?? 'no_email',
            name: displayName,
            avatar: photos?.[0].value ?? '',
        })

        done(null, user);
    }
}