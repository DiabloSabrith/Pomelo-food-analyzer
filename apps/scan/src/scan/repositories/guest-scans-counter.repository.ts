import { Injectable } from '@nestjs/common';
import { PrismaService } from "@scan/database/prisma.service";

@Injectable()
export class GuestScansCounterRepository {
    constructor(private readonly prismaService: PrismaService) {
    }

    async getGuestScansCount(guestId: string): Promise<number> {
        const result = await this.prismaService.guestScanCounter.findUnique({
            where: { guestId }
        });

        return result?.scansCount ?? 0;
    }

    async incrementGuestScansCount(guestId: string): Promise<void> {
        const counter = await this.prismaService.guestScanCounter.upsert({
            where: { guestId },
            create: { guestId, scansCount: 1 },
            update: { scansCount: { increment: 1 } },
        });
    }
}
