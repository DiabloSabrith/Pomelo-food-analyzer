import {IIngredient} from "@app/interfaces/ingredient.interface";

export interface IAnalysis {
    scanId: string;
    additivesDangerIndex: number;
    healthIndex: number;
    ingredients: IIngredient[];
    hasSugar: boolean;
    allergens: string[];
}