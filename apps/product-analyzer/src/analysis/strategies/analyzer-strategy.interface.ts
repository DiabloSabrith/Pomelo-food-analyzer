import {ScanCompositionChanged} from "@app/contracts/scan/scan-composition.changed";
import {IAnalysis} from "@app/interfaces";

export interface IAnalyzerStrategy {
    analyze(data: ScanCompositionChanged.Payload): Promise<IAnalysis>;
}