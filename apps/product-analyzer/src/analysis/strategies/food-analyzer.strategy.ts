import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {IAdditive, IAnalysis} from "@app/interfaces";
import {Injectable} from "@nestjs/common";
import {AdditiveRepository} from "@product-analyzer/additive/additive.repository";
import {AbstractAnalyzerStrategy} from "@product-analyzer/analysis/strategies/abstract-analyzer.strategy";

@Injectable()
export class FoodAnalyzerStrategy extends AbstractAnalyzerStrategy {
    constructor(
        protected readonly additiveRepository: AdditiveRepository,
    ) {
        super(additiveRepository);
    }

    async analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis> {
        const additivesList = await this.additiveRepository.getAll();
        const additives = this.identifyAdditives(data.ingredients, additivesList);
        console.log("Origin composition: ", data.ingredients);
        console.log("Founded ingredients: ", additives.map(additive => `${additive.name} (${additive.code}) ${additive.danger}/5`));


        const additivesDangerIndex = this.calculateAdditivesDangerIndex(additives);
        const healthIndex = 100 - additivesDangerIndex;

        console.log("Additives danger index: " + additivesDangerIndex);

        const hasSugar = this.hasSugar(data.ingredients);
        const allergens = this.getAllergens(data.ingredients);
        console.log(hasSugar ? "Has sugar" : "No sugar");
        console.log("Allergens: ", allergens);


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
        // Skip unknown danger (-1)
        additives = additives.filter(additive => additive.danger >= 0);
        if (!additives.length) return 0;

        const weights = {
            0: 0.09,
            1: 0.2,
            2: 0.32,
            3: 0.8,
            4: 1.5,
            5: 3.0
        };

        const sumOfWeightedSquares = additives.reduce((sum, additive) => {
            const weight = weights[additive.danger];
            return sum + weight * Math.pow(additive.danger, 2);
        }, 0);

        const rms = Math.sqrt(sumOfWeightedSquares / additives.length);
        return Math.round(Math.min((rms / 5) * 100, 100));
    }

    hasSugar(ingredients: string[]) {
        return this.hasIngredient(ingredients, [
            "сахар",
            "сахарный песок",
            "сахар белый",
            "сахар белый кристаллический",
            "sugar"
        ])
    }

    /**
     * Returns an array of allergens found in the product composition.
     * @param ingredients
     * @returns string[] - Array of detected allergens.
     */
    getAllergens(ingredients: string[]): string[] {
        const knownAllergens: string[] = [
            'молоко', 'сгущенное молоко', 'сливки', 'сухое молоко', 'сливочное масло', 'топленое масло', 'маргарин',
            'яйца', 'куриные яйца', 'яйцо', 'яицо', 'желток яичный', 'яичный желток',
            'рыба', 'лосось', 'треска', 'окунь', 'камбала', 'сом', 'хек', 'тунец', 'скумбрия',
            'пшеница', 'глютен', 'пшеничная мука',
            'орехи', 'арахис', 'кунжут', 'кешью', 'миндаль', 'фундук', 'грецкий', 'пекан', 'фисташки', 'макадамия',
            'соя', 'соевая мука', 'соевое молоко',
            'моллюски', 'мидии', 'улитки', 'кальмары', 'устрицы',
            'лактоза',
            'горчица',
            'сельдерей',
            'люпин',
        ];

        return this.findMatchingIngredients(ingredients, knownAllergens);
    }
}