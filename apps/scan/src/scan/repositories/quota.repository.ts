import { Quota } from "@app/interfaces/quota.interface";
import { Injectable } from '@nestjs/common';
import { PrismaService } from "@scan/database/prisma.service";
import { QuotaEntity } from "@scan/scan/entities/QuotaEntity";

type PrismaTransaction = Omit<PrismaService, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use'>;

@Injectable()
export class QuotaRepository {
    constructor(private readonly prismaService: PrismaService) {
    }

    async findByUserId(userId: string, tx?: PrismaTransaction) {
        const prisma = tx || this.prismaService;
        return prisma.quota.findUnique({
            where: { userId }
        }) as Promise<Quota | null>;
    }

    async findByGuestId(guestId: string, tx?: PrismaTransaction) {
        const prisma = tx || this.prismaService;
        return prisma.quota.findUnique({
            where: { guestId }
        }) as Promise<Quota | null>;
    }

    async create(quotaEntity: QuotaEntity, tx?: PrismaTransaction) {
        const prisma = tx || this.prismaService;
        return prisma.quota.create({
            data: quotaEntity
        });
    }

    async update(quotaEntity: QuotaEntity, tx?: PrismaTransaction) {
        const prisma = tx || this.prismaService;
        return prisma.quota.update({
            where: {id: quotaEntity.id},
            data: quotaEntity
        });
    }

    async delete(id: string, tx?: PrismaTransaction): Promise<void> {
        const prisma = tx || this.prismaService;
        await prisma.quota.delete({
            where: { id }
        });
    }
}