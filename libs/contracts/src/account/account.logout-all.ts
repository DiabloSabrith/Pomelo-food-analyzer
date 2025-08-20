import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountLogoutAll {
    export const url = microserviceUrls.apiGateway + "/auth/logout-all";

    export class Request {

    }

    export class Response {
        success: boolean;
    }
}
