import { microserviceUrls } from "@app/config/microservice-urls";
import { Scan } from "@app/interfaces";

export namespace ScanGetScansByUserId {
    export function getPath(userId: string): string {
        return `/users/${userId}/scans`;
    }

    export function getUrl(userId: string): string {
        return microserviceUrls.scan + getPath(userId);
    }

    export class Request {

    }

    export class Response {
        scans: Scan[];
    }
}
