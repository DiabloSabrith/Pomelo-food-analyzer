export interface Subscription {
  id: string;
  userId: string;
  purchasedAt: Date;
  expiresAt: Date;
  price: number;
  debugInfo?: any;
  isActive: boolean;
  startedAt?: Date;
  deactivatedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

