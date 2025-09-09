import { Scan } from "@app/interfaces";

export namespace ScanGetScansByUserId {
    export function getPath(userId: string): string {
        return `/users/${userId}/scans`;
    }

    export class Request {

    }

    export class Response {
        scans: Scan[];
    }
}
