import { microserviceUrls } from "@app/config/microservice-urls";
import { PublicUser } from "@app/interfaces";

export namespace AccountRefresh {
    export const url = microserviceUrls.apiGateway + "/auth/refresh";

    export class Request {

    }

    export class Response {
        success: boolean;
        user: PublicUser;
    }
}
