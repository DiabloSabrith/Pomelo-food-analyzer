import {IAnalysis} from "@app/interfaces/analysis.interface";

export enum ScanType {
    FOOD = 'food',
    COSMETIC = 'cosmetic',
}

export enum ScanStatus {
    CREATED = "created",
    RECOGNITION_FAILED = "recognition_failed",
    RECOGNIZED = "recognized",
    ANALYSIS_FAILED = "analysis_failed",
    COMPLETED = "completed",
}

export interface IScan {
    id: string
    userId: string;

    type: ScanType;
    status: ScanStatus

    name: string | null;
    photoUrl: string | null;
    composition: string | null;
    ingredients: string[];
    analysis: IAnalysis | null;

    updatedAt?: Date;
    createdAt?: Date;
}