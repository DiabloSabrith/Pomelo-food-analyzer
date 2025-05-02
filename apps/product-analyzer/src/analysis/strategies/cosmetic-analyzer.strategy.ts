import {ScanCompositionChanged} from "@app/contracts/scan/scan-composition.changed";
import {IAnalysis, ScanType} from "@app/interfaces";
import {Injectable} from "@nestjs/common";
import {IAnalyzerStrategy} from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";

@Injectable()
export class CosmeticAnalyzerStrategy implements IAnalyzerStrategy {
    async analyze(data: ScanCompositionChanged.Payload): Promise<IAnalysis> {
        // Logic for FOOD
        console.log(data, 'Process cosmetic');

        // Simulate some analysis logic
        return {
            type: ScanType.COSMETIC,
            scanId: data.scanId,
        }
    }
}