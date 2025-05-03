import {Analysis, FoodAnalysis, Scan, ScanStatus, ScanType} from "@app/interfaces";
import {Prisma} from "../../prisma/generated/client";
import JsonNull = Prisma.NullTypes.JsonNull;

export class ScanEntity implements Scan {
    id: string;
    userId: string;

    type: ScanType;
    status: ScanStatus;

    name: string;
    photoUrl: string;
    composition: string;
    ingredients: string[];
    analysis: Analysis | null;

    createdAt?: Date;
    updatedAt?: Date;

    constructor(scan: Partial<Scan>) {
        if (scan.id) this.id = scan.id;
        this.type = scan.type || ScanType.FOOD;
        this.status = scan.status || ScanStatus.CREATED;
        this.userId = scan.userId || '';

        this.name = scan.name || '';
        this.photoUrl = scan.photoUrl || '';
        this.composition = scan.composition || '';
        this.ingredients = scan.ingredients || [];
        this.analysis = scan.analysis || null;

        this.createdAt = scan.createdAt || undefined
        this.updatedAt = scan.updatedAt || undefined;
    }

    public setStatus(status?: ScanStatus) {
        if(!status) return this;
        this.status = status;
        return this;
    }

    public setType(type?: ScanType) {
        if(!type) return this;
        this.type = type;
        return this;
    }

    public setPhoto(url?: string) {
        if(!url) return this;
        this.photoUrl = url;
        return this;
    }

    public setName(name?: string) {
        if(!name) return this;
        this.name = name;
        return this;
    }

    public setComposition(composition?: string) {
        if(!composition) return this;
        this.composition = composition;
        return this;
    }

    public setIngredients(ingredients?: string[]) {
        if(!ingredients) return this;
        this.ingredients = ingredients;
        return this;
    }

    public setAnalysis(analysisResult?: Analysis) {
        if(!analysisResult) return this;
        this.analysis = analysisResult;
        return this;
    }
}
