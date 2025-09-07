import { ScanService } from "@api-gateway/scan/scan.service";
import { Controller } from '@nestjs/common';

@Controller('users')
export class UserController {
    constructor(
        private readonly scanService: ScanService
    ) {
    }
}
