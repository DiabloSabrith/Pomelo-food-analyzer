import {Analysis, CosmeticAnalysis, FoodAnalysis, Ingredient, Scan, ScanType} from "@app/interfaces";
import {Injectable} from '@nestjs/common';
import {PrismaService} from "@scan/database/prisma.service";
import {ScanEntity} from "@scan/scan/scan.entity";
import {Prisma} from "../../prisma/generated/client";
import JsonNull = Prisma.JsonNull;

@Injectable()
export class ScanRepository {
    constructor(private readonly prismaService: PrismaService) {
    }

    async getAll() {
        return this.prismaService.scan.findMany() as Promise<Scan[]>;
    }

    async findOne(id: string) {
        return this.prismaService.scan.findUnique({
            where: {
                id
            }
        }) as Promise<Scan>;
    }

    async findAllByUserId(userId: string) {
        return this.prismaService.scan.findMany({
            where: {
                userId: userId
            }
        }) as Promise<Scan[]>;
    }

    async create(data: ScanEntity) {
        return this.prismaService.scan.create({
            data: data as ScanEntity & {analysis: object}
        }) as Promise<Scan>;
    }

    async update(data: ScanEntity) {
        return this.prismaService.scan.update({
            where: {id: data.id},
            data: data as ScanEntity & {analysis: object}
        }) as Promise<Scan>;
    }

    async delete(data: ScanEntity) {
        return this.prismaService.scan.delete({
            where: {id: data.id},
        });
    }
}
