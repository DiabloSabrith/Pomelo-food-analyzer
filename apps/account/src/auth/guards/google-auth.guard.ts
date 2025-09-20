import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class GoogleAuthGuard extends AuthGuard('google') {
    getAuthenticateOptions(context: ExecutionContext) {
        const req = context.switchToHttp().getRequest();
        const redirectUrl = req.query.redirect_url || '/';

        return {
            // Pass additional data to the OAuth provider via state parameter
            state: JSON.stringify({ redirectUrl })
        };
    }
}