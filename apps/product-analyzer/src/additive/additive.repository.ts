import {AdditivesType} from "@app/interfaces";
import {slug} from "@app/utils";
import {CACHE_MANAGER} from "@nestjs/cache-manager";
import {Inject, Injectable, OnModuleInit} from '@nestjs/common';
import {Cache} from "cache-manager";
import {PrismaService} from "../database/prisma.service";
import {EventEmitter2} from "@nestjs/event-emitter";

@Injectable()
export class AdditiveRepository implements OnModuleInit {
    constructor(
        @Inject(CACHE_MANAGER) private cacheManager: Cache,
        private readonly prismaService: PrismaService,
        private readonly eventEmitter: EventEmitter2
    ) {
    }

    async onModuleInit() {
        // Save the ENTIRE additives table to the in memory cache
        await this.getAll();

        // Uncomment this line to check speed without cache
        // await this.cacheManager.del("additives");
    }

    async getAll() {
        return await this.cacheManager.wrap<AdditivesType>(
            "additives",
            async () => {
                console.error("Additives cache miss");

                // Get additives from db
                const additives = await this.prismaService.additive.findMany();

                // Group the additives by code
                const additivesMap = additives.reduce<AdditivesType>(
                    (acc, additive) => {
                        acc[slug(additive.code)] = additive;
                        return acc;
                    }, {}
                );

                // Emit event to notify of cache update
                this.eventEmitter.emit("additives.updated");

                return additivesMap;
            }
        )
    }

    async getOneByCode(code: string) {
        // Get one additive by code from CACHE or DB for the first time
        const additives = await this.getAll();
        return additives[code] || null;
    }
}
