import { ScanType } from "@app/interfaces";

export namespace ScanCompositionSubmitted {
    export const topic = "scan.composition-submitted.event";

    export class Payload {
        scanId: string;
        type: ScanType;
        composition: string;
        aiAnalysisRequired: boolean;
    }
}

