import { ProductAnalyzerAnalyzed, ScanCompositionSubmitted } from "@app/contracts";
import { ScanCompositionChanged } from "@app/contracts/scan/scan-composition.changed";
import { ScanStatusChanged } from "@app/contracts/scan/scan.status-changed";
import { ScanType } from "@app/interfaces";
import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from "@nestjs/microservices";
import { IAnalyzerStrategy } from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";
import { CosmeticAnalyzerStrategy } from "@product-analyzer/analysis/strategies/cosmetic-analyzer.strategy";
import { FoodAnalyzerStrategy } from "@product-analyzer/analysis/strategies/food-analyzer.strategy";

@Injectable()
export class AnalysisService {
    private strategies: Map<ScanType, IAnalyzerStrategy>;

    constructor(
        @Inject(FoodAnalyzerStrategy) private readonly foodStrategy: FoodAnalyzerStrategy,
        @Inject(CosmeticAnalyzerStrategy) private readonly cosmeticStrategy: CosmeticAnalyzerStrategy,
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
        this.strategies = new Map([
            [ScanType.FOOD, foodStrategy],
            [ScanType.COSMETIC, cosmeticStrategy],
        ]);
    }

    private emitStatus(scanId: string, status: ScanStatusChanged.Statuses) {
        this.kafkaService.emit<void, ScanStatusChanged.Payload>(ScanStatusChanged.topic, {
            scanId,
            status,
        });
    }

    async analyzeComposition(data: ScanCompositionSubmitted.Payload) {
        try {
            // throw new Error('test')
            // Emit the ANALYZING status
            this.emitStatus(data.scanId, ScanStatusChanged.Statuses.ANALYZING);

            // Get strategy for analyzing by scan type
            const strategy = this.strategies.get(data.type);
            if (!strategy) throw new Error(
                'Unknown scan type, only FOOD and COSMETIC are supported'
            );

            // Analyze the data
            const result = await strategy.analyze({
                ingredients: this.getIngredients(data.composition),
            });

            // Emit the ANALYZED status
            this.emitStatus(data.scanId, ScanStatusChanged.Statuses.ANALYZED);

            // Emit the analysis result
            this.kafkaService.emit<void, ProductAnalyzerAnalyzed.Payload>(
                ProductAnalyzerAnalyzed.topic,
                {
                    scanId: data.scanId,
                    analysisResult: result
                }
            );
        } catch (error) {
            // Handle the error and emit a failure status
            setTimeout(() => {
                this.emitStatus(data.scanId, ScanStatusChanged.Statuses.ANALYSIS_FAILED);
            }, 50);

            console.warn("Error during analysis:", error);
        }
    }

    /**
     * Get ingredients array from composition string
     * @param composition
     * @private
     */
    private getIngredients(composition: string) {
        // ingredients = composition.split(/[,;:\.]+|\sи\s/)
        //     .map((i) => i.trim());

        return composition
            .split(
                /[,;:\[\]\.]+|\sи\s|\sили\s|(?<![EeЕе](?:\s|-)?\d{1,4})\(|\)(?![a-z]{0,5}\))|[()]/
            )
            .map((i) => i.trim());
    }
}