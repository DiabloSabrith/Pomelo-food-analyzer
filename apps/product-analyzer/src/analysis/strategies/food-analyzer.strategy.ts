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

    async analyze(data: ScanIngredientsChanged.Payload): Promise<IAnalysis> {
        const additivesList = await this.additiveRepository.getAll();
        const additives = this.identifyAdditives(data.ingredients, additivesList);

        // console.log(additives[0]);
        // console.log(additives[2]);

        // Simulate some analysis logic
        return {
            scanId: data.scanId,
            healthIndex: 50,
            ingredientsDetails: {}
        }
    }
}