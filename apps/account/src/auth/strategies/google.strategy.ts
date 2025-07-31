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
        const { id, name, emails, photos, } = profile;
        console.log(profile)

        // TODO return real user
        // {
        //   provider: 'google',
        //   sub: '110706071101297696655',
        //   id: '110706071101297696655',
        //   displayName: 'Color Kat',
        //   name: { givenName: 'Color Kat', familyName: undefined },
        //   given_name: 'Color Kat',
        //   family_name: undefined,
        //   email_verified: true,
        //   verified: true,
        //   email: 'katik7979@gmail.com',
        //   emails: [ { value: 'katik7979@gmail.com', type: 'account' } ],
        //   photos: [
        //     {
        //       value: 'https://lh3.googleusercontent.com/a/ACg8ocL_k2XQs94dPQU3ximL1MHzm7t0md1dWLfoNnUTy0CrlWB3eETO=s96-c',
        //       type: 'default'
        //     }
        //   ],
        //   picture: 'https://lh3.googleusercontent.com/a/ACg8ocL_k2XQs94dPQU3ximL1MHzm7t0md1dWLfoNnUTy0CrlWB3eETO=s96-c',
        //   _raw: '{\n' +
        //     '  "sub": "110706071101297696655",\n' +
        //     '  "name": "Color Kat",\n' +
        //     '  "given_name": "Color Kat",\n' +
        //     '  "picture": "https://lh3.googleusercontent.com/a/ACg8ocL_k2XQs94dPQU3ximL1MHzm7t0md1dWLfoNnUTy0CrlWB3eETO\\u003ds96-c",\n' +
        //     '  "email": "katik7979@gmail.com",\n' +
        //     '  "email_verified": true\n' +
        //     '}',
        //   _json: {
        //     sub: '110706071101297696655',
        //     name: 'Color Kat',
        //     given_name: 'Color Kat',
        //     picture: 'https://lh3.googleusercontent.com/a/ACg8ocL_k2XQs94dPQU3ximL1MHzm7t0md1dWLfoNnUTy0CrlWB3eETO=s96-c',
        //     email: 'katik7979@gmail.com',
        //     email_verified: true
        //   }
        // }
        // {
        //   provider: 'google',
        //   providerId: '110706071101297696655',
        //   email: 'katik7979@gmail.com',
        //   name: 'Color Kat undefined',
        //   avatar: 'https://lh3.googleusercontent.com/a/ACg8ocL_k2XQs94dPQU3ximL1MHzm7t0md1dWLfoNnUTy0CrlWB3eETO=s96-c'
        // }

        const user = {
            provider  : 'google',
            providerId: id,
            email     : emails?.[0].value,
            name      : `${name?.givenName} ${name?.familyName}`,
            avatar    : photos?.[0].value,
        };

        done(null, user);
    }
}