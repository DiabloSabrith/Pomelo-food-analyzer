import { Analysis, EnergyValue, Scan, ScanStatus, ScanType } from "@app/interfaces";
import { QuotaEntity } from "@scan/quota/entities";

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
        this.guestId = this.userId ? null : (scan.guestId || null); // Only if no userId

        this.name = scan.name || '';
        this.photoUrl = scan.photoUrl || '/images/no-scan-photo.png';
        this.composition = scan.composition || '';
        this.energyValue = scan.energyValue || null;
        this.analysis = scan.analysis || null;
        this.aiAnalysis = scan.aiAnalysis || null;

        this.createdAt = scan.createdAt || undefined
        this.updatedAt = scan.updatedAt || undefined;
    }

    /**
     * Return true if all required fields are filled and scan is completed.
     */
    public isCompleted() {
        return (
            this.analysis &&  // Analysis is required
            typeof this.aiAnalysis == 'string' // AiAnalysis is required, but can be empty string in case of AI_ANALYSIS_FAILED
        );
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

    /**
     * Apply quota permissions to the scan entity.
     * Hide or limit certain fields based on the quota settings.
     */
    public applyQuotaPermissions(quota: QuotaEntity): Scan {
        const result: Scan = { ...this };

        // Hide AI analysis if not available in quota
        if (!quota.aiAnalysisAvailable) {
            result.aiAnalysis = null;
        }

        // Apply permissions for food scans
        if (result.analysis && result.analysis.type === ScanType.FOOD) {
            // Limited ingredients list
            if (!quota.showAllIngredients) result.analysis = {
                ...result.analysis,
                ingredients: result.analysis.ingredients.slice(0, 6),
            };
        }

        return result;
    }

}
