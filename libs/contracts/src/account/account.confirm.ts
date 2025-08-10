import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountConfirm {
    export const url = microserviceUrls.account + "/auth/confirm";

    export class Request {

    }

    export class Response {
        message: string;
    }
}
