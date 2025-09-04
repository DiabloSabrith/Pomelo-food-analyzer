import { PublicUser } from "@app/interfaces";

export namespace AccountRefresh {
    export const path = "/auth/refresh";

    export class Request {

    }

    export class Response {
        success: boolean;
        user: PublicUser;
    }
}
