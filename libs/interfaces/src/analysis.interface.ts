import {IIngredient} from "@app/interfaces/ingredient.interface";
import {ScanType} from "@app/interfaces/scan.interface";

export type IAnalysis = IFoodAnalysis | ICosmeticAnalysis;

export interface IFoodAnalysis {
    type: ScanType.FOOD;
    scanId: string;

    additivesDangerIndex: number;
    healthIndex: number;
    ingredients: IIngredient[];
    hasSugar: boolean;
    hasColoring: boolean;
    hasFlavors: boolean;
    hasPreservatives: boolean;
    allergens: string[];
}

export interface ICosmeticAnalysis {
    type: ScanType.COSMETIC;
    scanId: string;
}