import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {IAnalysis} from "@app/interfaces";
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

    // ADI
    calculateAdditiveDangerIndex(additives) {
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
            const weight = weights[additive.danger];
            return sum + weight * Math.pow(additive.danger, 2);
        }, 0);

        const rms = Math.sqrt(sumOfWeightedSquares / additives.length);
        return Math.min((rms / 5) * 100, 100);
    }

    calculateAdditiveDangerIndex1(additives) {
        if (!additives.length) return 0;

        const weights = {
            0: -3.1,
            1: -1.5,
            2: 1.0,
            3: 1.5,
            4: 2.0,
            5: 4.0
        };

        const sumOfWeightedSquares = additives.reduce((sum, additive) => {
            const weight = weights[additive];
            return sum + weight * Math.pow(additive, 2);
        }, 0);

        const rms = Math.sqrt(Math.max(0, sumOfWeightedSquares) / additives.length);
        return Math.min((rms / 5) * 100, 100);
    }

    async analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis> {
        const additivesList = await this.additiveRepository.getAll();
        const additives = this.identifyAdditives(data.ingredients, additivesList);

        console.log(additives.map(additive => additive.danger));
        // console.log(additives[2]);

        // Simulate some analysis logic
        return {
            scanId: data.scanId,
            healthIndex: 50,
            ingredientsDetails: {}
        }
    }
}