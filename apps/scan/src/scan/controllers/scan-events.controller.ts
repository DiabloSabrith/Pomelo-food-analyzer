import {
    AccountUserCreated,
    IngredientsRecognitionAiAnalysed,
    ProductAnalyzerAnalyzed,
    ScanStatusChanged,
} from "@app/contracts";
import { IngredientsRecognitionRecognized } from "@app/contracts";
import { Controller, } from '@nestjs/common';
import { EventPattern } from "@nestjs/microservices";
import { ScanCrudService, ScanEventsService } from '../services';

@Controller()
export class ScanEventsController {
    constructor(
        private readonly scanEventsService: ScanEventsService,
        private readonly scanCrudService: ScanCrudService,
    ) {
    }

    @EventPattern(ScanStatusChanged.topic)
    handleOrderStatusChanged(data: ScanStatusChanged.Payload) {
        this.scanEventsService.handleScanStatusChanged(data);
    }

    @EventPattern(IngredientsRecognitionRecognized.topic)
    async handleCompositionRecognized(data: IngredientsRecognitionRecognized.Payload) {
        await this.scanEventsService.handleCompositionRecognized(data);
    }

    @EventPattern(IngredientsRecognitionAiAnalysed.topic)
    async handleAiAnalyzed(data: IngredientsRecognitionAiAnalysed.Payload) {
        console.log(
            'handle'
        )
        await this.scanEventsService.handleAiAnalyzed(data);
    }

    @EventPattern(ProductAnalyzerAnalyzed.topic)
    async handleAnalyzed(data: ProductAnalyzerAnalyzed.Payload) {
        try {
            await this.scanEventsService.handleAnalyzed(data);
        } catch (error) {
            // TODO 5 retries
            console.warn("Error during analysis:", error);
        }
    }

    @EventPattern(AccountUserCreated.topic)
    async handleUserCreated(data: AccountUserCreated.Payload) {
        await this.scanCrudService.transferGuestScansToUser({
            userId: data.userId,
            guestId: data.guestId,
        });
    }
}
