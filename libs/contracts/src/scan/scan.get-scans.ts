import { microserviceUrls } from "@app/config/microservice-urls";
import { Scan } from "@app/interfaces";

export namespace ScanGetScans {
    export const path = '/scans';
    export const url = microserviceUrls.scan + path;

    export class Request {

    }

    export class Response {
        scans: Scan[];
    }
}
