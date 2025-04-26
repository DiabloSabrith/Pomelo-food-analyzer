import {IAdditive, IScan, ScanStatus, ScanType} from "@app/interfaces";

export class AdditiveEntity implements IAdditive {

    id: number;
    code: string;
    name: string;
    danger: number;
    origins: string[] | string;
    categories: string[] | string;
    synonyms: string[];
    description: string;
    healthHarm: string;
    healthBenefit: string;
    usage: string;
    legislation: string;
    referenceUrl: string;

    constructor(additive: Partial<IAdditive>) {
        if (additive.id) this.id = additive.id;
        this.code = additive.code || '???';
        this.name = additive.name || 'Нет данных';
        this.danger = additive.danger || -1;
        this.origins = additive.origins || 'Нет данных';
        this.categories = additive.categories || 'Нет данных';
        this.synonyms = additive.synonyms || [];
        this.description = additive.description || 'Нет данных';
        this.healthHarm = additive.healthHarm || 'Нет данных';
        this.healthBenefit = additive.healthBenefit || 'Нет данных';
        this.usage = additive.usage || 'Нет данных';
        this.legislation = additive.legislation || 'Нет данных';
        this.referenceUrl = additive.referenceUrl || '';
    }

    // public setStatus(status?: ScanStatus) {
    //     if(!status) return this;
    //     // this.status = status;
    //     return this;
    // }


}
