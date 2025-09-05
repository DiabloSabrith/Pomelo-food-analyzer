import { EnergyValue } from "@app/interfaces";

export namespace IngredientsRecognitionRecognized {
    export const topic = "ingredients-recognition.recognized.event";

    export class Payload {
        scanId: string;
        name: string;
        composition: string;
        aiAnalysis: string | null;
        energyValue: EnergyValue;
    }
}
