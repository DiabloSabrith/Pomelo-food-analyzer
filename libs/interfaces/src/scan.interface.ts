import { Analysis } from "@app/interfaces/analysis.interface";

export enum ScanType {
    FOOD     = 'food',
    COSMETIC = 'cosmetic',
}

export enum ScanStatus {
    CREATED            = "created",
    RECOGNITION_FAILED = "recognition_failed",
    RECOGNIZED         = "recognized",
    AI_ANALYZED        = "ai_analyzed",
    AI_ANALYSIS_FAILED = "ai_analysis_failed",
    ANALYZED           = "analyzed",
    ANALYSIS_FAILED    = "analysis_failed",
    COMPLETED          = "completed",
}

export type EnergyValue = {
    weight: string | null;
    kcal: number | null;
    protein: number | null;
    fat: number | null;
    carbohydrates: number | null;
}

export interface Scan {
    id: string
    userId: string | null;
    guestId: string | null;

    type: ScanType;
    status: ScanStatus
    name: string | null;
    photoUrl: string | null;
    composition: string | null;
    energyValue: EnergyValue | null;
    analysis: Analysis | null;
    aiAnalysis: string | null;

    updatedAt?: Date | string;
    createdAt?: Date | string;
}