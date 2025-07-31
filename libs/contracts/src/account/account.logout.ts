import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountLogout {
    export const url = microserviceUrls.account + "/auth/logout";

    export class Request {

    }

    export class Response {
        success: boolean;
    }
}
