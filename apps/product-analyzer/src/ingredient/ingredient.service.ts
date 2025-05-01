import {CACHE_MANAGER} from "@nestjs/cache-manager";
import {Inject, Injectable, NotFoundException} from '@nestjs/common';
import {Cache} from "cache-manager";
import {IngredientRepository} from "@product-analyzer/ingredient/ingredient.repository";

@Injectable()
export class IngredientService {
    constructor(
        @Inject(CACHE_MANAGER) private cacheManager: Cache,
        private readonly ingredientRepository: IngredientRepository,
    ) {
    }

    getAll() {
        return this.ingredientRepository.getAll();
    }

    async getByCode(code: string) {
        const ingredient = await this.ingredientRepository.getOneByCode(code);
        if (!ingredient) throw new NotFoundException(`ingredient not found: ${code}`);

        return ingredient;
    }
}
