import { FullUserProfile } from "@app/interfaces";

export namespace AccountCurrentUser {
    export const path = '/users/me';

    export class Request {
        // Please, provide cookie with access_token or authorization header
    }

    export class Response {
        fullUserProfile: FullUserProfile;
    }
}
