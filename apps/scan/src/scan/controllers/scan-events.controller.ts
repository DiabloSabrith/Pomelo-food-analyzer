import { AccountUserCreated, ProductAnalyzerAnalyzed, } from "@app/contracts";
import { IngredientsRecognitionRecognized } from "@app/contracts";
import { Controller, } from '@nestjs/common';
import { EventPattern } from "@nestjs/microservices";
import { ScanQuotaService, ScanService } from '../services';

@Controller()
export class ScanEventsController {
    constructor(
        private readonly scanService: ScanService,
        private readonly scanQuotaService: ScanQuotaService,
    ) {
    }

    @EventPattern(IngredientsRecognitionRecognized.topic)
    async handleCompositionRecognized(data: IngredientsRecognitionRecognized.Payload) {
        await this.scanService.handleCompositionRecognized(data);
    }

    @EventPattern(ProductAnalyzerAnalyzed.topic)
    async handleAnalyzed(data: ProductAnalyzerAnalyzed.Payload) {
        try {
            await this.scanService.handleAnalyzed(data);
        } catch (error) {
            // TODO 5 retries
            console.warn("Error during analysis:", error);
        }
    }

    @EventPattern(AccountUserCreated.topic)
    async handleUserCreated(data: AccountUserCreated.Payload) {
        await this.scanQuotaService.transferGuestScansToUser({
            userId: data.userId,
            guestId: data.guestId,
        });
    }
}
