import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountConfirm {
    export const url = microserviceUrls.apiGateway + "/auth/confirm";

    export class Request {

    }

    export class Response {
        message: string;
    }
}
