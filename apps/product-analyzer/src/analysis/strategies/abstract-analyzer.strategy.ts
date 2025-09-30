import { Analysis } from "@app/interfaces";
import { Ingredient } from "@app/interfaces/ingredient.interface";
import { Injectable } from "@nestjs/common";
import { IAnalyzerData, IAnalyzerStrategy } from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";
import { IngredientEntity } from "@product-analyzer/ingredient/ingredient.entity";
import Fuse from 'fuse.js';
import { v4 as uuid } from 'uuid';

@Injectable()
export abstract class AbstractAnalyzerStrategy implements IAnalyzerStrategy {

    private fuseIngredientsInstance: Fuse<Ingredient>;

    /**
     * Initialize the fuzzy search instance for provided list of ingredients.
     * @param ingredients
     */
    initializeIngredientsFuse(ingredients: Ingredient[]) {
        this.fuseIngredientsInstance = new Fuse(ingredients, {
            keys: ['code', 'name', 'synonyms'],
            isCaseSensitive: false,
            ignoreDiacritics: true,
            ignoreLocation: true,
            threshold: 0.25, // 0.3 - GOOD
            shouldSort: true,
            includeScore: true,
            includeMatches: false,
            minMatchCharLength: 3
        });
    }

    // constructor(
    //     protected readonly additiveRepository: AdditiveRepository,
    // ) {}

    /**
     * Identify matching IngredientEntity objects
     * by applying fuzzy search to OCR-recognized `ingredients`
     * against a list of possible ingredients passed to initializeIngredientsFuse.
     *
     * @param ingredients - array of ingredient strings that was recognized by OCR.
     * @returns ingredientEntities - array of IngredientEntity objects.
     */
    identifyIngredients(
        ingredients: string[]
    ) {
        const ingredientEntities: IngredientEntity[] = [];

        ingredients.forEach((ingredient) => {
            if (!ingredient || ingredient.length < 3) return;
            let ingredientEntity: IngredientEntity;

            let targetIngredient =
                // Try to extract the code from the additive
                ingredient.match(/([EeЕе])(?:\s|-)?\d{1,4}(?:\([a-z]{0,5}\)|[a-z]{0,4})?/)?.[0] ??
                // Remove additive category prefix
                ingredient.replace(/кр.с.тел.|к.нсервант.?|.мульгат.р.?|ант..ксидант.?|ант..к.сл.тел.|ста..л.затор.?|регулятор.?\sк.сл.тн.сти|.агуст.тел.|фиксатор.?\s.краски|п.дсл.ст.тел.|влаг.удер..вающи.\s.гент|ра.рыхл.тел./ig, '');

            // Fuzzy search
            const matchedIngredients = this.fuseIngredientsInstance.search(targetIngredient);
            const bestMatchedIngredient = matchedIngredients[0];

            // Handle exception for fuzzy search.
            // If it's true, we don't want to match it with any ingredient.
            let hasExceptionIngredient =
                !!ingredient.match(/(?<=\s|^)аромат.?(?=\s|$)/i) // prevent "аромата" => "каротиновая кислота"
            ;

            if (!bestMatchedIngredient || hasExceptionIngredient) {
                // No matches, save ingredient as it appears in the origin ingredients
                // without any additional information.
                ingredientEntity = new IngredientEntity({
                    code: "Unknown-ingredient-" + uuid(),
                    name: ingredient,
                });
            } else {
                // Match found, create an IngredientEntity object
                ingredientEntity = new IngredientEntity(bestMatchedIngredient.item)
            }

            // console.log("Search for " + ingredient, `Result - ${ingredientEntity.name} (${ingredientEntity.code})`, "Score: ", bestMatchedIngredient?.score);

            ingredientEntities.push(ingredientEntity);
        });

        return ingredientEntities
            // Remove duplicates by id
            .filter((obj1, i, arr) =>
                arr.findIndex(obj2 => (obj2.code === obj1.code)) === i
            )
            // Sort by danger
            .sort((a, b) => b.danger - a.danger)
        ;
    }

    /**
     * Return matching ingredient raw name
     * if there's any of targetIngredient from `targetIngredients` in the `ingredients` list.
     *
     * @param ingredients - Array of ingredients where to search.
     * @param targetIngredients - array of target ingredient names to search for.
     * @param threshold - fuzzy search threshold.
     */
    findIngredient(ingredients: string[], targetIngredients: string[], threshold = 0.4) {
        const fuse = new Fuse(ingredients, {
            isCaseSensitive: false,
            ignoreDiacritics: true,
            ignoreLocation: true,
            threshold: threshold,
            shouldSort: true,
            includeScore: true,
            includeMatches: false,
            minMatchCharLength: 2,
        });

        for (let targetIngredient of targetIngredients) {
            const result = fuse.search(targetIngredient);
            if (result.length > 0 && (result[0].score || 0) <= threshold) {
                // console.log(targetIngredient, fuse.search(targetIngredient)[0], threshold);
                return result[0].item;
            }
        }

        return "";
    }

    /**
     * Return `true` if there's any targetIngredient from `targetIngredients` in the `ingredients` list.
     *
     * @param ingredients - Array of ingredients where to search.
     * @param targetIngredients - array of target ingredient names to search for.
     * @param threshold - fuzzy search threshold.
     */
    hasIngredient(ingredients: string[], targetIngredients: string[], threshold = 0.4) {
        return !!this.findIngredient(ingredients, targetIngredients, threshold);
    }

    /**
     * Searches for targetIngredients within the ingredients list and returns an array of found ingredients.
     *
     * @param ingredients - Array of ingredient names.
     * @param targetIngredients - array of target ingredient names to search for.
     * @returns string[] - Array of found ingredients.
     */
    findMatchingIngredients(ingredients: string[], targetIngredients: string[]): string[] {
        const foundIngredients: string[] = [];

        for (const ingredient of targetIngredients) {
            const matchingIngredient = this.findIngredient(ingredients, [ingredient], 0.3);
            if (matchingIngredient) {
                foundIngredients.push(matchingIngredient);
            }
        }

        return foundIngredients;
    }

    abstract analyze(data: IAnalyzerData): Promise<Analysis>
}