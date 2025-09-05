import { microserviceUrls } from "@app/config/microservice-urls";
import { Scan } from "@app/interfaces";

export namespace ScanGetScan {
    export function getPath(id: string): string {
        return `/scans/${id}`;
    }

    export function getUrl(id: string): string {
        return microserviceUrls.scan + getPath(id);
    }

    export class Request {

    }

    export class Response {
        scan: Scan;
    }
}
