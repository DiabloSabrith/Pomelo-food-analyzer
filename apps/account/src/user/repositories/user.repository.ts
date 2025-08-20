import { PrismaService } from "@account/database/prisma.service";
import { UserEntity } from "@account/user/entities/user.entity";
import { User } from "@app/interfaces";
import { Roles } from "@app/interfaces/role.interface";
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepository {

    private readonly _include = {
        account: true,
        roles: {
            include: {
                permissions: true,
            },
        },
    };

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
            include: this._include
        }) as Promise<User>;
    }

    async findOneByEmail(email: string) {
        return this.prismaService.user.findUnique({
            where  : { email },
            include: this._include,
        }) as Promise<User>;
    }

    async findOneByProvider(provider: string, providerId: string) {
        return this.prismaService.user.findFirst({
            where  : {
                provider,
                providerId,
            },
            include: this._include,
        }) as Promise<User>;
    }

    async create(data: UserEntity) {
        const {permissions, ...user} = data;

        const defaultRole = await this.prismaService.role.findUnique({
            where: { name: Roles.USER }
        });

        return this.prismaService.user.create({
            data   : {
                ...user,
                account: {
                    create: user.account
                },
                roles: {
                    connect: { id: defaultRole?.id },
                },
            },
            include: this._include,
        }) as Promise<User>;
    }

    async update(data: UserEntity) {
        const {userId, ...account} = data.account;
        const {roles, permissions, ...user} = data;
        return this.prismaService.user.update({
            where: { id: data.id },
            data: {
                ...user,
                account: {
                    update: account,
                }
            },
            include: this._include,
        }) as Promise<User>;
    }

    async delete(data: UserEntity) {
        return this.prismaService.user.delete({
            where: { id: data.id },
        });
    }
}