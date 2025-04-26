import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {AdditivesType, IAdditive, IAnalysis} from "@app/interfaces";
import {Inject, Injectable} from "@nestjs/common";
import {IAnalyzerStrategy} from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";
import {AdditiveRepository} from "@product-analyzer/additive/additive.repository";
import Fuse from 'fuse.js';
import {AdditiveEntity} from "@product-analyzer/additive/additive.entity";

@Injectable()
export abstract class AbstractAnalyzerStrategy implements IAnalyzerStrategy {
    constructor(
        protected readonly additiveRepository: AdditiveRepository,
    ) {
    }

    /**
     * Identify matching AdditiveEntity objects
     * by applying fuzzy search to OCR-recognized `ingredients`
     * against a list of possible additives.
     *
     * @param ingredients - array of ingredient strings that was recognized by OCR.
     * @param allAdditives - additives list to search against.
     * @returns - array of AdditiveEntity objects.
     */
    async identifyAdditives(
        ingredients: string[],
        allAdditives: AdditivesType
    ) {
        const fuse = new Fuse(Object.values(allAdditives), {
            keys: ['code', 'name', 'synonyms'],
            isCaseSensitive: false,
            ignoreLocation: true,
            threshold: 0.3, // 0.3 - GOOD
            shouldSort: true,
            includeScore: true,
            includeMatches: false,
        });

        const additiveEntities: AdditiveEntity[] = [];

        ingredients.forEach((ingredient) => {
            let additiveEntity: AdditiveEntity;

            // TODO: cache recognized text <=> additive
            const matchedAdditives = fuse.search(ingredient);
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

            console.log("Search for " + ingredient, `Result - ${additiveEntity.name} (${additiveEntity.code})`, "Score: ", bestMatchedAdditive.score);

            additiveEntities.push(additiveEntity);
        });

        return additiveEntities;
    }

    abstract analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis>
}