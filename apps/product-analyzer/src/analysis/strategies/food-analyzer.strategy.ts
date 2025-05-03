import {ScanCompositionChanged} from "@app/contracts/scan/scan-composition.changed";
import {Analysis, Ingredient, ScanType} from "@app/interfaces";
import {Injectable, OnModuleInit} from "@nestjs/common";
import {AbstractAnalyzerStrategy} from "@product-analyzer/analysis/strategies/abstract-analyzer.strategy";
import {OnEvent} from "@nestjs/event-emitter";
import {IngredientRepository} from "@product-analyzer/ingredient/ingredient.repository";
import {IngredientEntity} from "@product-analyzer/ingredient/ingredient.entity";
import {IAnalyzerData} from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";

@Injectable()
export class FoodAnalyzerStrategy extends AbstractAnalyzerStrategy implements OnModuleInit {
    constructor(
        protected readonly ingredientRepository: IngredientRepository,
    ) {
        super();
    }

    onModuleInit() {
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

    async analyze(data: IAnalyzerData): Promise<Analysis> {
        const ingredients = this.identifyIngredients(data.ingredients);

        this.debug("Origin composition: ", data.ingredients);
        this.debug("Founded ingredients: ", ingredients.map(ingredient => `${ingredient.name} (${ingredient.code}) ${ingredient.danger}/5`));

        const hasSugar = this.hasSugar(data.ingredients);
        const hasColoring = this.hasColoring(data.ingredients);
        const hasFlavors = this.hasFlavors(data.ingredients);
        const hasPreservatives = this.hasPreservatives(data.ingredients, ingredients);
        const allergens = this.getAllergens(data.ingredients);

        this.debug(hasSugar ? "Has sugar" : "No sugar");
        this.debug(hasColoring ? "Has coloring" : "No coloring");
        this.debug(hasFlavors ? "Has flavors" : "No flavors");
        this.debug(hasPreservatives ? "Has preservatives" : "No preservatives");
        this.debug("Allergens: ", allergens);

        const additivesDangerIndex = this.calculateAdditivesDangerIndex(
            ingredients, {
                hasFlavors,
                hasColoring,
            }
        );
        const healthIndex = 100 - additivesDangerIndex;

        this.debug("Additives danger index: " + additivesDangerIndex);

        return {
            type: ScanType.FOOD,
            additivesDangerIndex: additivesDangerIndex,
            healthIndex: healthIndex,
            ingredients: ingredients,
            hasSugar: hasSugar,
            hasColoring: hasColoring,
            hasFlavors: hasFlavors,
            hasPreservatives: hasPreservatives,
            allergens: allergens,
        }
    }

    /**
     * Calculate the danger index of all additives.
     * Additives danger index - ADI
     * @param ingredients
     * @param options
     */
    calculateAdditivesDangerIndex(
        ingredients: Ingredient[],
        options: {
            hasSugar?: boolean,
            hasFlavors?: boolean,
            hasColoring?: boolean
        }
    ) {
        if (!ingredients.length) return 0;

        // Skip unknown danger (-1) or not dangerous (0) ingredients
        let dangerousIngredients = ingredients.filter(ingredient => ingredient.danger > 0);
        let safeIngredients = ingredients.filter(ingredient => ingredient.danger <= 0);

        const weights = {
            0: 0.09,
            1: 0.2,
            2: 0.32,
            3: 0.8,
            4: 1.5,
            5: 3.0
        };

        const sumOfWeightedSquares = dangerousIngredients.reduce((sum, ingredient) => {
            const weight = weights[ingredient.danger];
            return sum + weight * Math.pow(ingredient.danger, 2);
        }, 0);

        let adi = Math.sqrt(sumOfWeightedSquares / (dangerousIngredients.length || 1));

        // Normalize the result to a range of 0-100
        adi = (adi / 5) * 100;

        this.debug("Base adi=" + Math.round(adi));
        this.debug("Safe ingredients penalty: ", Math.min(20, Math.max(safeIngredients.length - 6, 0) * 0.5));
        this.debug("Dangerous ingredients penalty: ", Math.min(20, Math.floor(dangerousIngredients.length / 3) * 5));

        let penalty =
            // Ingredients count penalty (0.5 for each safe ingredient over 6)
            Math.min(20, Math.max(safeIngredients.length - 6, 0) * 0.5) +
            // Additives count penalty (5 for every 3 dangerous additives)
            Math.min(20, Math.floor(dangerousIngredients.length / 3) * 5) +
            // Flavors penalty
            (options.hasFlavors ? 5 : 0) +
            // Coloring penalty
            (options.hasColoring ? 5 : 0)
        ;

        adi += penalty;

        return Math.round(Math.min(adi, 100));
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
     * Check if the product contains food preservatives.
     * @param ingredients - Array of ingredient names
     * @param ingredientEntities - Array of ingredient entities
     */
    hasPreservatives(ingredients: string[], ingredientEntities: IngredientEntity[]) {
        return (
            !!ingredients.join(", ").match(/к.нс.рвант.?/i) ||
            ingredientEntities.some(ingredient => ingredient.categories.includes("Консерванты"))
        )
    }

    /**
     * Returns an array of allergens found in the product composition.
     * @param ingredients
     * @returns string[] - Array of detected allergens.
     */
    getAllergens(ingredients: string[]): string[] {
        const knownAllergens: string[] = [
            'молоко', 'молочное', 'молочная', 'молочный', 'сгущенное молоко', 'сливки', 'сухое молоко', 'порошок молочной сыворотки',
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

    private debug(...args: any[]) {
        if (false) return;
        console.log(...args);
    }
}