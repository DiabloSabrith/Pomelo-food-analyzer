import { PrismaService } from "@account/database/prisma.service";
import { UserEntity } from "@account/user/entities/user.entity";
import { User } from "@app/interfaces";
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepository {
    constructor(private readonly prismaService: PrismaService) {
    }

    async findAll() {
        return this.prismaService.user.findMany({
            include: { account: true }
        }) as Promise<User[]>;
    }

    async findOneById(id: string) {
        return this.prismaService.user.findUnique({
            where  : { id },
            include: { account: true }
        }) as Promise<User>;
    }

    async findOneByEmail(email: string) {
        return this.prismaService.user.findUnique({
            where  : { email },
            include: { account: true }
        }) as Promise<User>;
    }

    async findOneByProvider(provider: string, providerId: string) {
        return this.prismaService.user.findFirst({
            where  : {
                provider,
                providerId
            },
            include: { account: true }
        }) as Promise<User>;
    }

    async create(data: UserEntity) {
        return this.prismaService.user.create({
            data   : {
                ...data,
                account: {
                    create: data.account
                }
            },
            include: { account: true }
        }) as Promise<User>;
    }

    async update(data: UserEntity) {
        const {userId, ...account} = data.account;
        return this.prismaService.user.update({
            where: { id: data.id },
            data: {
                ...data,
                account: {
                    update: account,
                }
            },
            include: { account: true }
        }) as Promise<User>;
    }

    async delete(data: UserEntity) {
        return this.prismaService.user.delete({
            where: { id: data.id },
        });
    }
}