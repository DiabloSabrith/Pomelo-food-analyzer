import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {IAnalysis} from "@app/interfaces";
import {Inject, Injectable} from "@nestjs/common";
import {IAnalyzerStrategy} from "@product-analyzer/analysis/strategies/analyzer-strategy.interface";
import {AdditiveRepository} from "@product-analyzer/additive/additive.repository";
import Fuse from 'fuse.js';

@Injectable()
export class FoodAnalyzerStrategy implements IAnalyzerStrategy {
    constructor(
        private readonly additiveRepository: AdditiveRepository,
    ) {
    }

    async analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis> {
        const additives = await this.additiveRepository.getAll();
        console.log(additives['e440'], 'Additive by code');
        console.log(data, 'Process food');
        const fuse = new Fuse(Object.values(additives), {
            keys: ['code', 'name', 'synonyms'],
            isCaseSensitive: false,
            threshold: 0.9
        });

        data.ingredients.forEach((ingredient) => {
            const additive = fuse.search(ingredient)[0];
            if(!additive) return;
            console.log("Search for " + ingredient, "Result - " + additive.item.code, "Score: " + additive.score);
        })


        // Simulate some analysis logic
        return {
            scanId: data.scanId,
            healthIndex: 50,
            ingredientsDetails: {}
        }
    }
}