import { Injectable, OnModuleInit } from '@nestjs/common';
import { seed } from "@product-analyzer/database/seed";
import { PrismaClient } from "../../prisma/generated/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
    async onModuleInit() {
        await this.$connect();

        await seed();
    }
}
