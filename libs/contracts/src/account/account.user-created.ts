export namespace AccountUserCreated {
    export const topic = "account.user-created.event";

    export class Payload {
        userId: string;
        guestId: string;
    }
}
