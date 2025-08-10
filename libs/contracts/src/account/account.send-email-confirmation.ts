import { microserviceUrls } from "@app/config/microservice-urls";

export namespace AccountSendEmailConfirmation {
    export const url = microserviceUrls.account + "/auth/send-email-confirmation";

    export class Request {

    }

    export class Response {
        success: boolean;
    }
}
