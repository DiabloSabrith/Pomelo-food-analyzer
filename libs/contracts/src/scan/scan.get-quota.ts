import { microserviceUrls } from "@app/config/microservice-urls";
import { Quota } from "@app/interfaces";

export namespace ScanGetQuota {
    export const path = '/quota';
    export const url = microserviceUrls.scan + path;

    export class Request {

    }

    export class Response {
        quota: Quota;
    }
}
