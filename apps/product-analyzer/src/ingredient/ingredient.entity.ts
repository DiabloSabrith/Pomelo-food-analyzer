import { Ingredient } from "@app/interfaces/ingredient.interface";

export class IngredientEntity implements Ingredient {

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

    constructor(ingredient: Partial<Ingredient>) {
        if (ingredient.id) this.id = ingredient.id || 0;
        this.code = ingredient.code || '???';
        this.name = ingredient.name || 'Нет данных';
        this.danger = ingredient.danger ?? -1;
        this.origins = ingredient.origins || 'Нет данных';
        this.categories = ingredient.categories || 'Нет данных';
        this.synonyms = ingredient.synonyms || [];
        this.description = ingredient.description || 'Нет данных';
        this.healthHarm = ingredient.healthHarm || 'Нет данных';
        this.healthBenefit = ingredient.healthBenefit || 'Нет данных';
        this.usage = ingredient.usage || 'Нет данных';
        this.legislation = ingredient.legislation || 'Нет данных';
        this.referenceUrl = ingredient.referenceUrl || '';
    }

    // public setStatus(status?: ScanStatus) {
    //     if(!status) return this;
    //     // this.status = status;
    //     return this;
    // }


}
