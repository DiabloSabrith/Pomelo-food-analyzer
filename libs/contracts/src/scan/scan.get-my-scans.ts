import { Scan } from "@app/interfaces";
import { IsNumber, IsOptional, IsString, Min } from "class-validator";

export namespace ScanGetMyScans {
    export const path = `/scans/my`;

    export class Request {
        @IsOptional()
        // @Transform(({ value }) => parseInt(value, 10))
        // @Type(() => Number)
        @IsNumber()
        @Min(1)
        limit?: number;

        @IsOptional()
        @IsString()
        cursor?: string;
    }

    export class Response {
        scans: Scan[];
        nextCursor: string | null;
        hasMore: boolean;
    }
}
