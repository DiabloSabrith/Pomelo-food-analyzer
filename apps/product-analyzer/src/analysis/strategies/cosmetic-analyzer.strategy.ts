import { Analysis, ScanType } from "@app/interfaces";
import { Injectable } from "@nestjs/common";
import { IAnalyzerData, IAnalyzerStrategy } from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";

@Injectable()
export class CosmeticAnalyzerStrategy implements IAnalyzerStrategy {
    async analyze(data: IAnalyzerData): Promise<Analysis> {
        // Logic for Cosmetic
        console.log(data, 'Process cosmetic');

        // Simulate some analysis logic
        return {
            type: ScanType.COSMETIC,
        }
    }
}