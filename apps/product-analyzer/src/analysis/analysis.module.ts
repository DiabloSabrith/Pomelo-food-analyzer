import {Module} from '@nestjs/common';
import {AnalysisService} from './analysis.service';
import {AnalysisController} from './analysis.controller';
import {FoodAnalyzerStrategy} from "@product-analyzer/analysis/strategies/food-analyzer.strategy";
import {CosmeticAnalyzerStrategy} from "@product-analyzer/analysis/strategies/cosmetic-analyzer.strategy";
import {AdditiveModule} from "@product-analyzer/additive/additive.module";

@Module({
    imports: [AdditiveModule],
    controllers: [AnalysisController],
    providers: [
        AnalysisService,
        FoodAnalyzerStrategy,
        CosmeticAnalyzerStrategy
    ],
})
export class AnalysisModule {
}
