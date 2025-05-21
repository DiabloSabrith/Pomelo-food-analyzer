import { ConfigModule } from "@app/config/config.module";
import { Module } from '@nestjs/common';
import { S3Service } from './s3.service';

@Module({
  imports: [ConfigModule],
  providers: [S3Service],
  exports: [S3Service],
})
export class S3Module {}
