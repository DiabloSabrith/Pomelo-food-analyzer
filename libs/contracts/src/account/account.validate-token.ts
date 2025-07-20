import { microserviceUrls } from "@app/config/microservice-urls";
import { User } from "@app/interfaces";
import { IsString } from 'class-validator';

export namespace AccountValidateToken {
    export const url = microserviceUrls.account + "/validate";

    export class Request {
        @IsString()
        access_token: string;
    }

    export class Response {
        user: User;
    }
}
