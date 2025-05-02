import {ScanCompositionChanged} from "@app/contracts/scan/scan-composition.changed";
import {IAnalysis, IIngredient} from "@app/interfaces";
import {Injectable, OnModuleInit} from "@nestjs/common";
import {AbstractAnalyzerStrategy} from "@product-analyzer/analysis/strategies/abstract-analyzer.strategy";
import {OnEvent} from "@nestjs/event-emitter";
import {IngredientRepository} from "@product-analyzer/ingredient/ingredient.repository";

@Injectable()
export class FoodAnalyzerStrategy extends AbstractAnalyzerStrategy implements OnModuleInit {
    constructor(
        protected readonly ingredientRepository: IngredientRepository,
    ) {
        super();
    }

    onModuleInit(){
        this.refreshIngredientsFuse();
    }

    /**
     * Initialize the fuzzy search instance for provided list of ingredients.
     */
    @OnEvent("ingredients.updated")
    async refreshIngredientsFuse() {
        const ingredients = await this.ingredientRepository.getAll();
        await this.initializeIngredientsFuse(Object.values(ingredients));
    }

    async analyze(data: ScanCompositionChanged.Payload): Promise<IAnalysis> {
        const ingredients = this.identifyIngredients(data.ingredients);

        console.log("Origin composition: ", data.ingredients);
        console.log("Founded ingredients: ", ingredients.map(ingredient => `${ingredient.name} (${ingredient.code}) ${ingredient.danger}/5`));

        const additivesDangerIndex = this.calculateAdditivesDangerIndex(ingredients);
        const healthIndex = 100 - additivesDangerIndex;

        console.log("Additives danger index: " + additivesDangerIndex);

        const hasSugar = this.hasSugar(data.ingredients);
        const hasColoring = this.hasColoring(data.ingredients);
        const hasFlavors = this.hasFlavors(data.ingredients);
        const allergens = this.getAllergens(data.ingredients);
        console.log(hasSugar ? "Has sugar" : "No sugar");
        console.log(hasColoring ? "Has coloring" : "No coloring");
        console.log(hasFlavors ? "Has flavors" : "No flavors");
        console.log("Allergens: ", allergens);

        return {
            scanId: data.scanId,
            additivesDangerIndex: additivesDangerIndex,
            healthIndex: healthIndex,
            ingredients: ingredients,
            hasSugar: hasSugar,
            allergens: allergens,
        }
    }

    /**
     * Calculate the danger index of all additives.
     * Additives danger index - ADI
     * @param ingredients
     */
    calculateAdditivesDangerIndex(ingredients: IIngredient[]) {
        // Skip unknown danger (-1)
        ingredients = ingredients.filter(ingredient => ingredient.danger >= 0);
        if (!ingredients.length) return 0;

        const weights = {
            0: 0.09,
            1: 0.2,
            2: 0.32,
            3: 0.8,
            4: 1.5,
            5: 3.0
        };

        const sumOfWeightedSquares = ingredients.reduce((sum, ingredient) => {
            const weight = weights[ingredient.danger];
            return sum + weight * Math.pow(ingredient.danger, 2);
        }, 0);

        const adi = Math.sqrt(sumOfWeightedSquares / ingredients.length);

        // TODO penalty for ingredients and additives count

        return Math.round(Math.min((adi / 5) * 100, 100));
    }

    /**
     * Check if the product contains sugar.
     * @param ingredients - Array of ingredients where search for.
     */
    hasSugar(ingredients: string[]) {
        return this.hasIngredient(ingredients, [
            "сахар",
            "сахарный песок",
            "сахар белый",
            "сахар белый кристаллический",
            "тростниковый сахар",
            "инвертный сахар",
            "сахароза",
            "глюкоза",
            "фруктоза",
            "лактоза",
            "мальтоза",
            "декстроза",
            "сироп",
            "глюкозный сироп",
            "сахарный сироп",
            "глюкозно-фруктозный сироп",
            "мёд",
            "мед",
            "агава",
            "sugar"
        ])
    }

    /**
     * Check if the product contains flavors.
     * @param ingredients - Array of ingredients where search for.
     */
    hasFlavors(ingredients: string[]) {
        return !!ingredients.join(", ").match(/ар.мат.?\s|ар.мат.зат.р.?|ар.мати.иру.щ.?.?\sве.еств./i);
    }

    /**
     * Check if the product contains food coloring.
     * @param ingredients - Array of ingredients where search for.
     */
    hasColoring(ingredients: string[]) {
        return !!ingredients.join(", ").match(/кр.с.тел.?|.и.ев..\sкрас.те..?|.ветово.\sагент/i);
    }

    /**
     * Returns an array of allergens found in the product composition.
     * @param ingredients
     * @returns string[] - Array of detected allergens.
     */
    getAllergens(ingredients: string[]): string[] {
        const knownAllergens: string[] = [
            'молоко', 'молочное', 'молочная','молочный','сгущенное молоко', 'сливки', 'сухое молоко', 'порошок молочной сыворотки',
            'сливочное масло', 'топленое масло',
            'лактоза',
            'маргарин',
            'яйца', 'яица', 'яйцо', 'яицо', 'желток', 'яичный', 'яичные', 'яичная', 'яичное',
            // 'рыба',
            'лосось', 'треска', 'окунь', 'камбала', 'сом', 'хек', 'тунец', 'скумбрия',
            'пшеница', 'пшеницы', 'глютен', 'пшеничная мука', 'пшеничная', 'пшеничное', 'пшеничный',
            'овёс', 'овсяные', 'овсяное', 'овсяная',
            'крупа манная',
            'орехи', 'арахис', 'кунжут', 'кешью', 'миндаль', 'фундук', 'грецкий', 'пекан', 'фисташки', 'макадамия',
            'соя', 'соевая мука', 'соевое молоко', 'соевый', 'соевая', 'соевое',
            // 'краб',
            'моллюски', 'мидии', 'улитки', 'кальмары', 'устрицы',
            'горчица', 'горчичный', 'горчичная', 'горчичное',
            'сельдерей',
            'люпин',
        ];

        return [...new Set(this.findMatchingIngredients(ingredients, knownAllergens))];
    }
}