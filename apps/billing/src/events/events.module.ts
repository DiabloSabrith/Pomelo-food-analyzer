import { EventsService } from '@billing/events/events.service';
import { KafkaModule } from '@app/kafka';
import { Module } from '@nestjs/common';

@Module({
  imports: [KafkaModule.register('billing')],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}

