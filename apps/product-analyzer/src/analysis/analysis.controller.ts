import {ScanIngredientsChanged} from "@app/contracts/scan/scan.ingredients-changed";
import {ScanType} from "@app/interfaces";
import {CACHE_MANAGER} from "@nestjs/cache-manager";
import {Controller, Get, Inject} from '@nestjs/common';
import {EventPattern} from "@nestjs/microservices";
import {Cache} from "cache-manager";
import {AnalysisService} from './analysis.service';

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

        let ingredients = [
            // Test for hasSugar
            "С4х4рный леС0к",
            // "Sugar",

            "ар4хис",
            "Ры6а",
            "Лшеничная мука",

            "E102",
            "E100(ii)",
            "Соевый пецнтнн",
            "Гуаровая камедъ",
            "сорбат капия",
            "6Ен3онат натрия",
            "кармииы",
            "гнлрокар6онат натрия",
            "карбоиаты аммОния",
            "кар6онат амм0ния",
            "пецитин с0евый",
            "стабилизатор Е 1420",
            "эмульгатор E 435",
            "лимонная кислота",
            "Регулятор кислотности - лимонная кислота",
        ];

        ingredients = "вода, фарш рыбный сурими 20% (рыба, стабилизаторы: Е420, сахар, Е452), крахмал пшеничный, крахмал кукурузный, масло рапсовое, крахмал тапиоковый модифицированный, белок соевый соль поваренная пищевая, сахар, загуститель Е407, красители: Е120, E160c, E171; усилитель вкуса и аромата: E621, E627, E631; ароматизатор крабовый."
            .split(/[,;:()\.и]+/)
            .map((i) => i.trim());

        ingredients = "картофель, масло растительное (олеин пальмовый), ароматизатор «краб»: сахар, соль йодированная, сыворотка молочная сухая, усилители вкуса и аромата (Е621, Е627, Е631), ароматические вещества, масло кокосовое, специи и пряные травы, натуральные красители (экстракт паприки и каротины)."
            .split(/[,;:()\.]+|\sи\s/)
            .map((i) => i.trim());

        ingredients = "масло подсолнечное рафинированное дезодорированное, очищенная вода, сахар, яичный желток, соль, регулятор кислотности (Е 260, Е 270), консервант Е 202, стабилизатор (Е 412, Е 415) идентичный натуральному ароматизатор горчица, антиоксидант Е 385, краситель натуральный бета-каротин Е 160а."
            .split(/[,;:()\.]+|\sи\s/)
            .map((i) => i.trim());


        await this.analysisService.analyzeIngredients({
            type: ScanType.FOOD,
            scanId: "test",
            ingredients: ingredients
        });
    }

    @EventPattern(ScanIngredientsChanged.topic)
    async handleIngredientsChanged(
        data: ScanIngredientsChanged.Payload,
    ) {
        await this.analysisService.analyzeIngredients(data);
    }
}
