import {Analysis} from "@app/interfaces";

export interface IAnalyzerData {
    ingredients: string[];
}

export interface IAnalyzerStrategy {
    analyze(data: IAnalyzerData): Promise<Analysis>;
}