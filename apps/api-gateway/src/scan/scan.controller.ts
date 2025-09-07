import { ScanService } from "@api-gateway/scan/scan.service";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { HttpService } from "@nestjs/axios";
import { Controller, Inject, OnModuleInit, Param, Sse } from '@nestjs/common';
import { ConfigService } from "@nestjs/config";
import { ClientKafka, EventPattern } from "@nestjs/microservices";

@Controller('scans')
export class ScanController implements OnModuleInit {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
        private readonly configService: ConfigService,
        private readonly httpService: HttpService,
        private readonly scanService: ScanService
    ) {
    }

    async onModuleInit() {
        // Subscribe to response for .send method
        this.kafkaService.subscribeToResponseOf('scan.add-scan.command');
        this.kafkaService.connect();
    }

    @Sse(':id/status-updates')
    sse(@Param('id') id: string) {
        return this.scanService.streamScanStatus(id);
    }

    @EventPattern(ScanStatusChanged.topic)
    handleOrderStatusChanged(data: ScanStatusChanged.Payload) {
        this.scanService.handleScanStatusChanged(data);
    }
}
