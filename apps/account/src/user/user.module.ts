import { UserRepository } from "@account/user/repositories/user.repository";
import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
    controllers: [UserController],
    providers  : [UserService, UserRepository],
    exports    : [UserService, UserRepository],
})
export class UserModule {
}
