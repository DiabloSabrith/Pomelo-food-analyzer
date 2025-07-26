import { PingContract as KafkaPingContract } from "@app/kafka";

export namespace PingContract {
    export const url = "/ping";

    export type ServiceStatus = 'up' | 'down';

    export class Request {

    }

    export class Response {
        status: ServiceStatus;
        service: string;       // Service name
        version: string;       // Service version
        responseTime: string;  // Response time in milliseconds
        timestamp: string;     // ISO8601 check timestamp
        uptime?: number;
        message?: string;      // Additional information or description of the reason for the status
        details: {
            kafka?: KafkaPingContract.Response & {kafkaStatus: string},
        }
    }
}
