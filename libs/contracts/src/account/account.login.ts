import { FullUserProfile, PublicUser } from "@app/interfaces";
import { IsEmail, IsString, MinLength } from 'class-validator';

export namespace AccountLogin {
    export const path = '/auth/login';

    export class Request {
        @IsEmail(undefined, {message: 'Введите корректный email'})
        email: string;

        @IsString()
        @MinLength(6, {message: 'Пароль должен быть не менее 6 символов'})
        password: string;
    }

    export class Response {
        success: boolean;
        user: FullUserProfile;
    }
}
