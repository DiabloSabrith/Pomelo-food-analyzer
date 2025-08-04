import { microserviceUrls } from '@app/config/microservice-urls';
import { IsEmail, IsString, MinLength } from 'class-validator';

export namespace AccountLogin {
    export const url = microserviceUrls.account + '/auth/login';

    export class Request {
        @IsEmail()
        email: string;

        @IsString()
        @MinLength(6)
        password: string;
    }

    export class Response {
        access_token: string;
        access_token_expires_in: number;
        refresh_token: string;
        refresh_token_expires_in: number;
    }
}
