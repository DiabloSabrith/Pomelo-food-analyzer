import { Analysis, EnergyValue, Scan, ScanStatus, ScanType } from "@app/interfaces";

export enum UserType {
    GUEST = 'GUEST',
    USER = 'USER',
    SUBSCRIBER = 'SUBSCRIBER'
}

export class ScanEntity implements Scan {
    id: string;
    userId: string | null;
    guestId: string | null;

    type: ScanType;
    status: ScanStatus;

    name: string;
    photoUrl: string;
    composition: string;
    energyValue: EnergyValue | null;
    analysis: Analysis | null;
    aiAnalysis: string | null;

    createdAt?: Date | string;
    updatedAt?: Date | string;

    constructor(scan: Partial<Scan>) {
        if (scan.id) this.id = scan.id;
        this.type = scan.type || ScanType.FOOD;
        this.status = scan.status || ScanStatus.CREATED;
        this.userId = scan.userId || null;
        this.guestId = scan.guestId || null;

        this.name = scan.name || '';
        this.photoUrl = scan.photoUrl || '/images/no-scan-photo.png';
        this.composition = scan.composition || '';
        this.energyValue = scan.energyValue || null;
        this.analysis = scan.analysis || null;
        this.aiAnalysis = scan.aiAnalysis || null;

        this.createdAt = scan.createdAt || undefined
        this.updatedAt = scan.updatedAt || undefined;
    }

    public setStatus(status?: ScanStatus) {
        if (!status) return this;
        this.status = status;
        return this;
    }

    public setType(type?: ScanType) {
        if (!type) return this;
        this.type = type;
        return this;
    }

    public setPhoto(url?: string) {
        if (!url) return this;
        this.photoUrl = url;
        return this;
    }

    public setName(name?: string) {
        if (!name) return this;
        this.name = name;
        return this;
    }

    public setComposition(composition?: string) {
        if (!composition) return this;
        this.composition = composition;
        return this;
    }

    public setEnergyValue(energyValue?: EnergyValue) {
        if (!energyValue) return this;
        this.energyValue = energyValue;
        return this;
    }

    public setAiAnalysis(aiAnalysis?: string | null) {
        if (!aiAnalysis) return this;
        this.aiAnalysis = aiAnalysis;
        return this;
    }

    public setAnalysis(analysisResult?: Analysis) {
        if (!analysisResult) return this;
        this.analysis = analysisResult;
        return this;
    }

    // ===== Methods to get scan data for different user types ===== //

    /**
     * Returns scan object for guest users
     * - Removes aiAnalysis field
     * - Limits ingredients to first 6 items
     */
    public toGuestView(): Partial<Scan> {
        const result: Scan = { ...this };
        result.aiAnalysis = null;

        // Limit ingredients to first 6 items
        if (result.analysis && result.analysis.type === ScanType.FOOD) {
            result.analysis = {
                ...result.analysis,
                ingredients: result.analysis.ingredients.slice(0, 6)
            };
        }

        return result;
    }

    /**
     * Returns scan object for registered users
     * - Removes aiAnalysis field
     * - Shows all ingredients
     */
    public toUserView(): Partial<Scan> {
        const result: Scan = { ...this };
        result.aiAnalysis = null;
        return result;
    }

    /**
     * Returns full scan object for subscribers
     */
    public toSubscriberView(): Scan {
        return { ...this };
    }
}
