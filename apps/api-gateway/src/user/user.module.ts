import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import {ScanService} from "@api-gateway/scan/scan.service";
import {ScanModule} from "@api-gateway/scan/scan.module";

@Module({
  imports: [ScanModule],
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule {}
