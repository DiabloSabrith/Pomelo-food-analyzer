import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {CACHE_MANAGER} from "@nestjs/cache-manager";
import {Controller, Get, Inject} from '@nestjs/common';
import {EventPattern} from "@nestjs/microservices";
import {Cache} from "cache-manager";
import {AnalysisService} from './analysis.service';
import {ScanType} from "@app/interfaces";

@Controller("analysis")
export class AnalysisController {
    constructor(
        private readonly analysisService: AnalysisService,
        @Inject(CACHE_MANAGER) private cacheManager: Cache
    ) {
    }

    @Get('cache')
    async getCache() {
        return this.cacheManager.wrap(
            "test",
            async () => {
                console.log("This is not cached value")
                return "test";
            },
            {ttl: 10000,}
        )
    }

    @Get('/test')
    async handleIngredientsChangedTest() {
        await this.analysisService.analyzeIngredients({
            type: ScanType.FOOD,
            scanId: "test",
            ingredients: [
                "Сахар",
                "E-100",
                "Куркумин",
                "Куркума",
                "E100",
                "Е-101",
                "Е101",
                "e-1o2",
                "e1o2",
                "витамин В2",
                "В2 витамины",
                "Витамины В2",
                "3итамипы В2",
            ]
        });
    }

    @EventPattern(ScanIngredientsChanged.topic)
    async handleIngredientsChanged(
        data: ScanIngredientsChanged.Payload,
    ) {
        await this.analysisService.analyzeIngredients(data);
    }
}
