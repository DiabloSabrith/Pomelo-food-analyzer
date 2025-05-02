import {IAnalysis} from "@app/interfaces";

export interface IAnalyzerData {
    ingredients: string[];
}

export interface IAnalyzerStrategy {
    analyze(data: IAnalyzerData): Promise<IAnalysis>;
}