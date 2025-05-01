import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {AdditivesType, IAdditive, IAnalysis} from "@app/interfaces";
import {Injectable} from "@nestjs/common";
import {AdditiveEntity} from "@product-analyzer/additive/additive.entity";
import {AdditiveRepository} from "@product-analyzer/additive/additive.repository";
import {IAnalyzerStrategy} from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";
import Fuse from 'fuse.js';

@Injectable()
export abstract class AbstractAnalyzerStrategy implements IAnalyzerStrategy {

    private fuseAdditivesInstance: Fuse<IAdditive>;

    /**
     * Initialize the fuzzy search instance for provided list of additives.
     * @param additives
     */
    initializeAdditivesFuse(additives: IAdditive[]) {
        this.fuseAdditivesInstance = new Fuse(additives, {
            keys: ['code', 'name', 'synonyms'],
            isCaseSensitive: false,
            ignoreDiacritics: true,
            ignoreLocation: true,
            threshold: 0.3, // 0.3 - GOOD
            shouldSort: true,
            includeScore: true,
            includeMatches: false,
        });
    }

    // constructor(
    //     protected readonly additiveRepository: AdditiveRepository,
    // ) {}

    /**
     * Identify matching AdditiveEntity objects
     * by applying fuzzy search to OCR-recognized `ingredients`
     * against a list of possible additives passed to initializeAdditivesFuse.
     *
     * @param ingredients - array of ingredient strings that was recognized by OCR.
     * @returns - array of AdditiveEntity objects.
     */
    identifyAdditives(
        ingredients: string[]
    ) {
        // this.fuseAdditivesInstance = new Fuse(a, {
        //     keys: ['code', 'name', 'synonyms'],
        //     isCaseSensitive: false,
        //     ignoreDiacritics: true,
        //     ignoreLocation: true,
        //     threshold: 0.3, // 0.3 - GOOD
        //     shouldSort: true,
        //     includeScore: true,
        //     includeMatches: false,
        // });

        const additiveEntities: AdditiveEntity[] = [];

        ingredients.forEach((ingredient) => {
            if (!ingredient) return;
            let additiveEntity: AdditiveEntity;

            let targetAdditive =
                // Try to extract the code from the ingredient
                ingredient.match(/([EeЕе])(?:\s|-)?\d{1,4}(?:\([a-z]{0,5}\)|[a-z]{0,4})?/)?.[0] ??
                // Remove additive category prefix
                ingredient.replace(/кр.с.тел.|к.нсервант.?|.мульгат.р.?|ант..ксидант.?|ант..к.сл.тел.|ста..л.затор.?|регулятор.?\sк.сл.тн.сти|.агуст.тел.|фиксатор.?\s.краски|п.дсл.ст.тел.|влаг.удер..вающи.\s.гент|ра.рыхл.тел./ig, '');

            // Fuzzy search
            const matchedAdditives = this.fuseAdditivesInstance.search(targetAdditive);
            const bestMatchedAdditive = matchedAdditives[0];

            if (!bestMatchedAdditive) {
                // No matches, save additive as it appears in the ingredients
                // without any additional information.
                additiveEntity = new AdditiveEntity({
                    name: ingredient,
                });
            } else {
                // Match found, create an AdditiveEntity object
                additiveEntity = new AdditiveEntity(bestMatchedAdditive.item)
            }

            // console.log("Search for " + ingredient, `Result - ${additiveEntity.name} (${additiveEntity.code})`, "Score: ", bestMatchedAdditive?.score);

            additiveEntities.push(additiveEntity);
        });

        return additiveEntities;
    }

    /**
     * Return matching ingredient raw name if there's any of targetIngredient from `targetIngredients` in the `ingredients` list.
     * @param ingredients
     * @param targetIngredients
     * @param threshold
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
     * @param ingredients
     * @param targetIngredients
     * @param threshold
     */
    hasIngredient(ingredients: string[], targetIngredients: string[], threshold = 0.4) {
        return !!this.findIngredient(ingredients, targetIngredients, threshold);
    }

    /**
     * Searches for targetIngredients within the ingredients list and returns an array of found ingredients.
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

    abstract analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis>
}