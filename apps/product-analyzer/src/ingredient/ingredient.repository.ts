import {IngredientsByCode} from "@app/interfaces/ingredient.interface";
import {slug} from "@app/utils";
import {CACHE_MANAGER} from "@nestjs/cache-manager";
import {Inject, Injectable, OnModuleInit} from '@nestjs/common';
import {EventEmitter2} from "@nestjs/event-emitter";
import {Cache} from "cache-manager";
import {PrismaService} from "../database/prisma.service";

@Injectable()
export class IngredientRepository implements OnModuleInit {
    constructor(
        @Inject(CACHE_MANAGER) private cacheManager: Cache,
        private readonly prismaService: PrismaService,
        private readonly eventEmitter: EventEmitter2
    ) {
    }

    async onModuleInit() {
        // Save the ENTIRE ingredients table to the in memory cache
        await this.getAll();

        // Uncomment this line to check speed without cache
        // await this.cacheManager.del("ingredients");
    }

    async getAll() {
        return await this.cacheManager.wrap<IngredientsByCode>(
            "ingredients",
            async () => {
                // Get ingredients from db
                const ingredients = await this.prismaService.ingredient.findMany();

                // Group the additives by code
                const additivesMap = ingredients.reduce<IngredientsByCode>(
                    (acc, ingredient) => {
                        acc[slug(ingredient.code)] = ingredient;
                        return acc;
                    }, {}
                );

                // Emit event to notify of cache update
                this.eventEmitter.emit("ingredients.updated");

                return additivesMap;
            }
        )
    }

    async getOneByCode(code: string) {
        // Get one ingredient by code from CACHE or DB for the first time
        const ingredient = await this.getAll();
        return ingredient[code] || null;
    }
}
