import { ScanService } from "@api-gateway/scan/scan.service";
import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UserController {
    constructor(
        private readonly scanService: ScanService
    ) {
    }

    @Get("/:userId/scans")
    getScansByUserId(@Param('userId') userId: string) {
        return this.scanService.getScansByUserId(userId);
    }
}
