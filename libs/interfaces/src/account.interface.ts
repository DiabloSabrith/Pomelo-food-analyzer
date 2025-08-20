export interface Account {
    id: string;
    userId?: string;

    avatar: string;
    name: string;

    /**
     * Array of ingredients that show warning
     * if user scan product with them.
     */
    bannedIngredients: string[];

    updatedAt?: Date | string;
    createdAt?: Date | string;
}