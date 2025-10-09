import { AccountLogin } from "@app/contracts";
import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') implements CanActivate {
    async canActivate(context: ExecutionContext): Promise<boolean> {
        // Validate here 'cause guards run before pipes
        const request = context.switchToHttp().getRequest();
        const object = plainToInstance(AccountLogin.Request, request.body);
        const errors = await validate(object);

        if (errors.length > 0) {
            throw new BadRequestException(errors);
        }

        // Run the default 'canActivate' method of AuthGuard
        return super.canActivate(context) as Promise<boolean>;
    }
}
