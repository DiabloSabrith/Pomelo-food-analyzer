import {ScanCompositionChanged} from "@app/contracts/scan/scan-composition.changed";
import {Analysis, ScanType} from "@app/interfaces";
import {Injectable} from "@nestjs/common";
import {IAnalyzerStrategy} from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";

@Injectable()
export class CosmeticAnalyzerStrategy implements IAnalyzerStrategy {
    async analyze(data: IAnalyzerData): Promise<Analysis> {
        // Logic for FOOD
        console.log(data, 'Process cosmetic');

        // Simulate some analysis logic
        return {
            type: ScanType.COSMETIC,
            scanId: data.scanId,
        }
    }
}