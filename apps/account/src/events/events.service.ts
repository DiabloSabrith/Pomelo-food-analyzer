import { AccountUserCreated } from "@app/contracts";
import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";

@Injectable()
export class EventsService {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    /**
     * Send event when New user has been registered.
     * @param userId
     * @param guestId
     */
    emitUserCreatedEvent(userId: string, guestId: string) {
        return this.kafkaService.emit<void, AccountUserCreated.Payload>(AccountUserCreated.topic, {
            userId,
            guestId,
        });
    }
}
