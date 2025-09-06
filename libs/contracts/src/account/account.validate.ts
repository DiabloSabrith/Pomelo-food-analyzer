import { microserviceUrls } from '@app/config/microservice-urls';
import { User } from "@app/interfaces";

export namespace AccountValidate {
    export const path = microserviceUrls.account + '/auth/validate';

    export class Request {
        // Please, provide cookie with access_token or authorization header
    }

    export class Response {
        user: User;
    }
}
