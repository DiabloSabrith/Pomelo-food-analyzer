import { microserviceUrls } from '@app/config/microservice-urls';

export namespace AccountGoogleCallback {
    export const url = microserviceUrls.apiGateway + '/auth/google/callback';

    export class Request {

    }

    export class Response {

    }
}
