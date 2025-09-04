import { IsEmail } from 'class-validator';

export namespace AccountSendResetPassword {
    export const path = "/auth/send-reset-password";

    export class Request {
        @IsEmail()
        email: string;
    }

    export class Response {
        success: boolean;
    }
}
