import { IsString } from 'class-validator';

export namespace AccountAuthGuest {
    export const path = '/auth/guest';

    export class Request {
        @IsString()
        fingerprint: string;
    }

    export class Response {
        success: boolean;
        guestId: string;
    }
}
