import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {IAdditive, IAnalysis} from "@app/interfaces";
import {Injectable} from "@nestjs/common";
import {AdditiveRepository} from "@product-analyzer/additive/additive.repository";
import {AbstractAnalyzerStrategy} from "@product-analyzer/analysis/strategies/abstract-analyzer.strategy";

@Injectable()
export class FoodAnalyzerStrategy extends AbstractAnalyzerStrategy{
    constructor(
        protected readonly additiveRepository: AdditiveRepository,
    ) {
        super(additiveRepository);
    }

    async analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis> {
        const additivesList = await this.additiveRepository.getAll();
        const additives = this.identifyAdditives(data.ingredients, additivesList);
        console.log("Additive dangers: ", additives.map(additive => additive.danger));


        const additivesDangerIndex = this.calculateAdditivesDangerIndex(additives);
        const healthIndex = 100 - additivesDangerIndex;

        console.log("Danger index: " + additivesDangerIndex);

        const hasSugar = this.hasIngredient(data.ingredients, ["сахар", "sugar"]);
        const allergens = this.getAllergens(data.ingredients);
        console.log(hasSugar ? "Has sugar" : "No sugar");
        console.log(allergens);


        return {
            scanId: data.scanId,
            additivesDangerIndex: additivesDangerIndex,
            healthIndex: healthIndex,
            additives: additives,
            hasSugar: hasSugar,
            allergens: allergens,
        }
    }

    /**
     * Calculate the danger index of all additives.
     * @param additives
     */
    calculateAdditivesDangerIndex(additives: IAdditive[]) {
        if (!additives.length) return 0;

        const weights = {
            0: 1.0,
            1: 1.0,
            2: 1.0,
            3: 1.0,
            4: 1.2,
            5: 4.0
        };

        const sumOfWeightedSquares = additives.reduce((sum, additive) => {
            const weight = weights[additive.danger] || 1.0;
            return sum + weight * Math.pow(additive.danger || 0, 2);
        }, 0);

        const rms = Math.sqrt(sumOfWeightedSquares / additives.length);
        return Math.round(Math.min((rms / 5) * 100, 100));
    }

    /**
     * Returns an array of allergens found in the product composition.
     * @param ingredients
     * @returns string[] - Array of detected allergens.
     */
    getAllergens(ingredients: string[]): string[] {
        const knownAllergens: string[] = [
            'орехи',
            'молоко',
            'глютен',
            'соя',
            'яйца',
            'арахис',
            'рыба',
            'моллюски',
            'пшеница',
            'лактоза'
        ];

        return this.findMatchingIngredients(ingredients, knownAllergens);
    }
}