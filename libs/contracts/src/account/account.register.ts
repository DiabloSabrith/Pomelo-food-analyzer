import { microserviceUrls } from "@app/config/microservice-urls";
import { PublicUser } from "@app/interfaces";
import { IsEmail, IsString, MinLength } from 'class-validator';

export namespace AccountRegister {
    export const url = microserviceUrls.apiGateway + "/auth/register";

    export class Request {
        @IsEmail()
        email: string;

        @IsString()
        @MinLength(6)
        password: string;
    }

    export class Response {
        success: boolean;
        user: PublicUser;
    }
}
