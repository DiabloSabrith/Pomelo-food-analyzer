import { microserviceUrls } from '@app/config/microservice-urls';

export namespace AccountGoogleCallback {
    export const url = microserviceUrls.account + '/auth/google/callback';

    export class Request {

    }

    export class Response {

    }
}
