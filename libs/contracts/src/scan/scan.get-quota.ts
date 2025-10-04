import { Quota } from "@app/interfaces";

export namespace ScanGetQuota {
    export const path = '/quota';

    export class Request {

    }

    export class Response {
        quota: Quota;
    }
}
