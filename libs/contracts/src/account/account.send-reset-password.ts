import { microserviceUrls } from "@app/config/microservice-urls";
import { IsEmail } from 'class-validator';

export namespace AccountSendResetPassword {
    export const url = microserviceUrls.apiGateway + "/auth/send-reset-password";

    export class Request {
        @IsEmail()
        email: string;
    }

    export class Response {
        success: boolean;
    }
}
