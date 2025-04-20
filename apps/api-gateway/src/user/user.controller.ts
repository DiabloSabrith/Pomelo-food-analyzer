import {Controller, Get, Param} from '@nestjs/common';
import {ScanService} from "@api-gateway/scan/scan.service";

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
