import { microserviceUrls } from "@app/config/microservice-urls";

export namespace ScanGetQuota {
    export const path = '/scans/quota';
    export const url = microserviceUrls.scan + path;

    export class Request {

    }

    export class Response {
        quota: {
            total: number;
            used: number;
            remaining: number;
        };
        aiAnalysisAvailable: boolean;
        canViewAllIngredients: boolean;
    }
}
