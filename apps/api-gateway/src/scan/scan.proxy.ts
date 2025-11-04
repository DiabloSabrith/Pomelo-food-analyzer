import { RequestMethod } from "@nestjs/common";

export const SCAN_PROXY = [
    { path: '/scans', method: RequestMethod.ALL },
    { path: '/scans/:scanId', method: RequestMethod.ALL },
    { path: '/users/:userId/scans', method: RequestMethod.ALL },
    { path: '/quota', method: RequestMethod.ALL },
];