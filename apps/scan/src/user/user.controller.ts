import {Controller, Get, Param} from '@nestjs/common';
import {ScanGetScansByUserId} from "@app/contracts";
import {ScanService} from "@scan/scan/scan.service";

@Controller('users')
export class UserController {
    constructor(
        private readonly scanService: ScanService
    ) {
    }

    @Get(':userId/scans')
    async getScansByUserId(@Param('userId') userId: string): Promise<ScanGetScansByUserId.Response> {
        return {
            scans: await this.scanService.findAllByUserId(userId)
        }
    }
}
