import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountRefresh {
    export const url = microserviceUrls.account + "/auth/refresh";

    export class Request {

    }

    export class Response {
        access_token: string;
        access_token_expires_in: number;
        refresh_token: string;
        refresh_token_expires_in: number;
    }
}
