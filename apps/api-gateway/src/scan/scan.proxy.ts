import { microserviceUrls } from "@app/config";

export const SCAN_PROXY = [
    { path: '/scans', target: microserviceUrls.scan },
    { path: '/scans/:scanId', target: microserviceUrls.scan },
    { path: '/users/:userId/scans', target: microserviceUrls.scan },
];