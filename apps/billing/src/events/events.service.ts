import { BillingSubscriptionDeactivated, BillingSubscriptionPurchased } from '@app/contracts';
import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class EventsService {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    /**
     * Send event when a subscription has been purchased.
     * @param userId
     * @param subscriptionId
     * @param expiresAt
     */
    emitSubscriptionPurchasedEvent(userId: string, subscriptionId: string, expiresAt: Date) {
        return this.kafkaService.emit<void, BillingSubscriptionPurchased.Payload>(
            BillingSubscriptionPurchased.topic,
            {
                userId,
                subscriptionId,
                expiresAt,
            },
        );
    }

    /**
     * Send event when a subscription has been deactivated.
     * @param userId
     * @param subscriptionId
     * @param deactivatedAt
     */
    emitSubscriptionDeactivatedEvent(userId: string, subscriptionId: string, deactivatedAt: Date) {
        return this.kafkaService.emit<void, BillingSubscriptionDeactivated.Payload>(
            BillingSubscriptionDeactivated.topic,
            {
                userId,
                subscriptionId,
                deactivatedAt,
            },
        );
    }
}

