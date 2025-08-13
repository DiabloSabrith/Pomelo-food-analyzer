import { microserviceUrls } from "@app/config/microservice-urls";
import { IsString, MinLength } from 'class-validator';

export namespace AccountResetPassword {
    export const url = microserviceUrls.account + "/auth/reset-password";

    export class Request {
        @IsString()
        token: string;

        @IsString()
        @MinLength(6)
        password: string;
    }

    export class Response {
        message: string;
    }
}
