import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import {ScanService} from "@scan/scan/scan.service";
import {ScanModule} from "@scan/scan/scan.module";

@Module({
  imports: [ScanModule],
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule {}
