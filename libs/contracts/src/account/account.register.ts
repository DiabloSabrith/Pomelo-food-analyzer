import { microserviceUrls } from "@app/config/microservice-urls";
import { User } from "@app/interfaces";
import { IsEmail, IsString, Min } from 'class-validator';

export namespace AccountRegister {
    export const url = microserviceUrls.account + "/auth/register";

    export class Request {
        @IsEmail()
        email: string;

        @IsString()
        @Min(6)
        password: string;
    }

    export class Response {
        user: User;
        access_token: string;
    }
}
