import { Scan } from "@app/interfaces";

export namespace ScanDelete {
    export function getPath(scanId: string): string {
        return `/scans/${scanId}`;
    }

    export class Request {

    }

    export class Response {
        scan: Scan;
    }
}
