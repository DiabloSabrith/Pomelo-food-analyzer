import { microserviceUrls } from "@app/config/microservice-urls";

export namespace CommonPing {
    export const url = microserviceUrls.apiGateway + "/ping";

    export type ServiceStatus = 'up' | 'down';

    export class Request {

    }

    export class Response {
        [key: string]: {
            status: ServiceStatus;
            service: string;       // Service name
            version: string;       // Service version
            responseTime: string;  // Response time in milliseconds
            timestamp: string;     // ISO8601 check timestamp
            uptime?: number;
            message?: string;      // Additional information or description of the reason for the status
        }
    }
}
