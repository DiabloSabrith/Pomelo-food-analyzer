import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from "@scan/database/prisma.service";

@Injectable()
export class GuestScanCounterService {
    private readonly GUEST_SCAN_LIMIT = 3;

    constructor(private readonly prismaService: PrismaService) {}

    async checkAndIncrementGuestScans(guestId: string): Promise<void> {
        const counter = await this.prismaService.guestScanCounter.upsert({
            where: { guestId },
            create: { guestId },
            update: {},
        });

        // Check if limit exceeded
        if (counter.scanCount >= this.GUEST_SCAN_LIMIT) {
            throw new BadRequestException (`У вас закончился лимит. Зарегистрируйтесь, чтобы получить больше сканов`);
        }

        // Increment counter
        await this.prismaService.guestScanCounter.update({
            where: { guestId },
            data: {
                scanCount: { increment: 1 },
            },
        });
    }
}
