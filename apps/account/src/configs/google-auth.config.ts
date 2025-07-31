import { ConfigService } from '@nestjs/config';

export const getGoogleAuthConfig = (configService: ConfigService) => {
    const clientID = configService.get<string>('GOOGLE_CLIENT_ID');
    const clientSecret = configService.get<string>('GOOGLE_CLIENT_SECRET');
    const callbackURL = configService.get<string>('GOOGLE_CALLBACK_URL');

    if (!clientID) throw new Error('clientID is not defined');
    if (!clientSecret) throw new Error('clientSecret is not defined');
    if (!callbackURL) throw new Error('callbackURL is not defined');


    return {
        clientID,
        clientSecret,
        callbackURL,
    };
}