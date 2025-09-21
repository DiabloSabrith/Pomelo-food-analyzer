import { EventsService } from "@account/events/events.service";
import { KafkaModule } from "@app/kafka";
import { Module } from '@nestjs/common';

@Module({
    imports: [
        KafkaModule.register('account'),
    ],
    providers: [EventsService],
    exports: [EventsService],
})
export class EventsModule {}
