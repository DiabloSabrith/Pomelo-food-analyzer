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
        // await this.analysisService.analyzeIngredients({
        //     type: ScanType.FOOD,
        //     scanId: "test",
        //     ingredients: [
        //         "dsfkvn-2vnsajdlv",
        //         "Сахар",
        //         "E-100",
        //         "Куркумин",
        //         "Куркума",
        //         "E100",
        //         "Е-101",
        //         "Е101",
        //         "e-1o2",
        //         "E-1o2",
        //         "витамин В2",
        //         "В2 витамины",
        //         "Витамины В2",
        //         "3итамипы В2",
        //         "Соевый лецитин",
        //         "Гаурова камедь",
        //         "Гуаровая камедь",
        //         "сорбат калия",
        //         "бензонат натрия",
        //         "краситель - кармины",
        //         "кармины",
        //         "маргарин",
        //         "гидрокарбонат натрия",
        //         "Пальмоядровое масло",
        //         "Пальмовое масло",
        //         "патока",
        //         "карбонаты аммония",
        //         "карбонат аммония",
        //         "лецитин соевый",
        //         "агент влагоудерживающий E 420ii",
        //         "E 420ii",
        //         "стабилизатор E 1420",
        //         "стабилизатор Е 1420",
        //         "E 1420",
        //         "регулятор кислотности Е 330",
        //         "Е 330",
        //         "ароматизатор",
        //         "эмульгатор Е 435",
        //         "эмульгатор E 435",
        //         "антиокислитель E 307",
        //         "E 307",
        //         "краситель E 100",
        //         "E 100",
        //     ]
        // });

        // await this.analysisService.analyzeIngredients({
        //     type: ScanType.FOOD,
        //     scanId: "test",
        //     ingredients: [
        //         "Соевый пецнтнн",
        //         "Гуаровая камедъ",
        //         "сорбат капия",
        //         "6Ен3онат натрия",
        //         "кармииы",
        //         "гнлрокар6онат натрия",
        //         "карбоиаты аммОния",
        //         "кар6онат амм0ния",
        //         "пецитин с0евый",
        //     ]
        // });

        await this.analysisService.analyzeIngredients({
            type: ScanType.FOOD,
            scanId: "test",
            ingredients: [
                // Test for hasSugar
                "С4х4рный леС0к",
                // "Sugar",

                "4р4хис",
                "Ры6а",
                "Лшеничная мука",

                "E102",
                "е-102",
                "E 1o2",
                "e1o2",
                "E100(ii)",
                "E100ii",
                "E100(ii",
                // "Соевый пецнтнн",
                "Гуаровая камедъ",
                "сорбат капия",
                "6Ен3онат натрия",
                "кармииы",
                "гнлрокар6онат натрия",
                "карбоиаты аммОния",
                "кар6онат амм0ния",
                "пецитин с0евый",
                "стабилизатор Е 1420",
                "регулятор кислотности Е 330",
                "эмульгатор E 435",
                "антиокислитель E 307",
                "краситель E 100",
                "лимонная кислота",
                "Регулятор кислотности - лимонная кислота",
                "Регупят0р киспотностн - лимонная кислота",
                "Регупят0р киспотностн - пнмонная киспота",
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
