export namespace IngredientsRecognitionAiAnalysed {
    export const topic = "ingredients-recognition.ai-analysed.event";

    export class Payload {
        scanId: string;
        aiAnalysis: string;
    }
}

