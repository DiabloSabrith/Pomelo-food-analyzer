export interface Quota {
    id: string;
    userId: string | null;
    guestId: string | null;

    // Quota details
    balance: number;
    dailyRefill: number;

    // Permissions
    aiAnalysisAvailable: boolean;
    showAllIngredients: boolean;

    updatedAt?: Date | string;
    createdAt?: Date | string;
}