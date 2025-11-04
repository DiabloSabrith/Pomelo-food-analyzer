import { Scan, ScanType } from "@app/interfaces";
import { IsEnum, IsOptional, IsString } from 'class-validator';

export namespace ScanUpdate {
    export function getPath(scanId: string): string {
        return `/scans/${scanId}`;
    }

    export class Request {
        @IsEnum(ScanType)
        @IsOptional()
        type?: ScanType;

        @IsString()
        @IsOptional()
        name?: string;

        @IsOptional()
        @IsString()
        composition?: string;
    }

    export class Response {
        scan: Scan;
    }
}
