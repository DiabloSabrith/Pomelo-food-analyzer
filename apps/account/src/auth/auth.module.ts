import { getJwtConfig } from "@account/configs/jwt.config";
import { UserModule } from "@account/user/user.module";
import { UserRepository } from "@account/user/user.repository";
import { Module } from '@nestjs/common';
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
    imports: [
        JwtModule.register(getJwtConfig()),
        UserModule,
    ],
    providers: [AuthService, UserRepository],
    controllers: [AuthController],
    exports: [AuthService],
})
export class AuthModule {}
