import {IAdditive} from "@app/interfaces/additive.interface";

export interface IAnalysis {
    scanId: string;
    additivesDangerIndex: number;
    healthIndex: number;
    additives: IAdditive[];
    hasSugar: boolean;
    allergens: string[];
}