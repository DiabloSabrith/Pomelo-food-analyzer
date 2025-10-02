import { Quota } from "@app/interfaces/quota.interface";
import { Injectable } from '@nestjs/common';
import { PrismaService } from "@scan/database/prisma.service";
import { QuotaEntity } from "@scan/quota/entities";
import { Prisma } from "../../../prisma/generated/client";

@Injectable()
export class QuotaRepository {
    constructor(private readonly prismaService: PrismaService) {
    }

    async findByUserId(userId: string, tx?: Prisma.TransactionClient) {
        const prisma = tx || this.prismaService;
        return prisma.quota.findUnique({
            where: { userId }
        }) as Promise<Quota | null>;
    }

    async findByGuestId(guestId: string, tx?: Prisma.TransactionClient) {
        const prisma = tx || this.prismaService;
        return prisma.quota.findUnique({
            where: { guestId }
        }) as Promise<Quota | null>;
    }

    async create(quotaEntity: QuotaEntity, tx?: Prisma.TransactionClient) {
        const prisma = tx || this.prismaService;
        return prisma.quota.create({
            data: quotaEntity
        });
    }

    async update(quotaEntity: QuotaEntity, tx?: Prisma.TransactionClient) {
        const prisma = tx || this.prismaService;
        return prisma.quota.update({
            where: { id: quotaEntity.id },
            data : quotaEntity
        });
    }

    async delete(id: string, tx?: Prisma.TransactionClient): Promise<void> {
        const prisma = tx || this.prismaService;
        await prisma.quota.delete({
            where: { id }
        });
    }

    async refillAllQuotas(): Promise<number> {
        const result = await this.prismaService.$executeRaw`
            UPDATE "Quota"
            SET 
                balance = daily_refill, 
                updated_at = NOW()
        `;

        return result;
    }
}
