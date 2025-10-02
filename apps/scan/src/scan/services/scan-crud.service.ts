import { UserOrGuest } from "@app/auth";
import { ScanGetMyScans } from "@app/contracts";
import { Injectable, NotFoundException } from '@nestjs/common';
import { ScanRepository } from "@scan/scan/repositories";

@Injectable()
export class ScanCrudService {
    constructor(
        private readonly scanRepository: ScanRepository
    ) {
    }

    findAll() {
        return this.scanRepository.findAll();
    }

    async findOne(scanId: string) {
        const scan = await this.scanRepository.findOne(scanId);
        if (!scan)
            throw new NotFoundException(`Скан с id=${scanId} не найден`);

        return scan;
    }

    async paginateAllByUserOrGuestId(
        { limit = 15, cursor }: ScanGetMyScans.Request,
        { userId, guestId }: { userId?: string, guestId?: string }
    ): Promise<ScanGetMyScans.Response> {
        const scans = await this.scanRepository.paginateAllByUserOrGuestId({
            limit,
            cursor,
            userId,
            guestId
        });

        const hasMore = scans.length > limit;
        const scansList = hasMore ? scans.slice(0, limit) : scans;
        const nextCursor = hasMore ? scansList[scansList.length - 1].id : null;

        return {
            scans: scansList,
            nextCursor,
            hasMore,
        };
    }

    /**
     * Delete scan by id.
     */
    async remove(scanId: string) {
        return {
            scan: await this.scanRepository.delete(scanId)
        };
    }

    /**
     * Remove guestId from all scans and assign them to the specified userId.
     */
    async transferGuestScansToUser({ guestId, userId }: UserOrGuest) {
        if (!guestId || !userId) return;

        const { count } = await this.scanRepository.updateGuestToUser(guestId, userId);
        console.log(`Transferred ${count} scans from guest ${guestId} to user ${userId}`)
    }
}
