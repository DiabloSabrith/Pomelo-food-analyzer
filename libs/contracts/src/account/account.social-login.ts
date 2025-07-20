import { microserviceUrls } from "@app/config/microservice-urls";
import { IsEmail, IsOptional, IsString } from 'class-validator';

export namespace AccountSocialLogin {
    export const url = microserviceUrls.account + '/auth/social/:provider';

    export function getUrl(provider: 'google'): string {
        return url.replace(':provider', provider);
    }

    export class Request {
        @IsEmail()
        @IsOptional()
        email: string;

        @IsString()
        token: string;
    }

    export class Response {
        // user: User
        access_token: string;
    }
}
