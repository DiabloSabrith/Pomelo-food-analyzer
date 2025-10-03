import { Scan } from "@app/interfaces";
import { Injectable } from '@nestjs/common';
import { PrismaService } from "@scan/database/prisma.service";
import { ScanEntity } from "@scan/scan/entities";
import {Prisma} from "../../../prisma/generated/client";


type SafeScanEntity = ScanEntity & {analysis: object, energyValue: object};

@Injectable()
export class ScanRepository {
    constructor(private readonly prismaService: PrismaService) {
    }

    async findAll() {
        return this.prismaService.scan.findMany({
            take: 50
        }) as Promise<Scan[]>;
    }

    async findOne(scanId: string) {
        return this.prismaService.scan.findUnique({
            where: {
                id: scanId
            }
        }) as Promise<Scan>;
    }

    async paginateAllByUserOrGuestId({
        limit,
        cursor,
        userId,
        guestId
    }: {
        limit: number,
        cursor?: string,
        userId?: string,
        guestId?: string
    }) {
        return this.prismaService.scan.findMany({
            where: {
                OR: [
                    ...(userId ? [{ userId }] : []),
                    ...(guestId ? [{ guestId }] : []),
                ],
            },
            orderBy: {
                createdAt: 'desc',
            },
            take: limit + 1, // Add 1 to check if there are more items
            ...(cursor && {
                cursor: {
                    id: cursor,
                },
                skip: 1, // Skip cursor
            }),
        }) as Promise<Scan[]>;
    }

    async create(data: ScanEntity, tx?: Prisma.TransactionClient) {
        const db = tx || this.prismaService;
        return db.scan.create({
            data: data as SafeScanEntity
        }) as Promise<Scan>;
    }

    async update(data: Partial<ScanEntity>) {
        return this.prismaService.scan.update({
            where: {id: data.id},
            data: data as Partial<SafeScanEntity>
        }) as Promise<Scan>;
    }

    async delete(scanId: string) {
        return this.prismaService.scan.delete({
            where: {id: scanId},
        }) as Promise<Scan>;
    }

    async updateGuestToUser(guestId: string, userId: string): Promise<{ count: number }> {
        return this.prismaService.scan.updateMany({
            where: { guestId },
            data: {
                guestId: null,
                userId,
            },
        });
    }

    async getUserScansCount(userId: string): Promise<number> {
        return this.prismaService.scan.count({
            where: { userId }
        });
    }
}
