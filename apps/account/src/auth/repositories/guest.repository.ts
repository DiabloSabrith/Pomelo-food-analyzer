import { PrismaService } from "@account/database/prisma.service";
import { Injectable } from '@nestjs/common';

@Injectable()
export class GuestRepository {
    constructor(private readonly prisma: PrismaService) {}

    async findOrCreateByFingerprint({
        fingerprint,
        ip,
        userAgent
    }: {
        fingerprint: string;
        ip?: string;
        userAgent?: string;
    }) {
        // If we have fingerprint that can identify guest,
        // try to use it
        if (fingerprint) {
            const existingGuests = await this.prisma.guest.findMany({
                where: { fingerprint },
            });

            // This guest already exits
            if (existingGuests.length > 0) {
                return existingGuests[0];
            }
        }

        // Create new guest session
        return this.prisma.guest.create({
            data: { fingerprint, ip, userAgent },
        });
    }
}
