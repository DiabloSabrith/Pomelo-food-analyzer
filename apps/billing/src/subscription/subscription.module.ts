import { Module } from '@nestjs/common';
import { SubscriptionController } from './subscription.controller';
import { SubscriptionService } from './subscription.service';
import { DatabaseModule } from '@billing/database/database.module';
import { EventsModule } from '@billing/events/events.module';

@Module({
  imports: [DatabaseModule, EventsModule],
  controllers: [SubscriptionController],
  providers: [SubscriptionService]
})
export class SubscriptionModule {}
