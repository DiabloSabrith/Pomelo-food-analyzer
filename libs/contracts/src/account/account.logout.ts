import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountLogout {
    export const url = microserviceUrls.apiGateway + "/auth/logout";

    export class Request {

    }

    export class Response {
        success: boolean;
    }
}
