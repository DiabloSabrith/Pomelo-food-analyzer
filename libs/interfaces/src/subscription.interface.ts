export interface Subscription {
  id: string;
  userId: string;
  purchasedAt: Date | string;
  expiresAt: Date | string;
  price: number;
  debugInfo?: any;
  isActive: boolean;
    updatedAt?: Date | string;
    createdAt?: Date | string;
}

