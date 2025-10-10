import { Body, Controller, Get, HttpCode, Patch, Post, UseGuards } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import { AuthGuard, GetUserId } from '@app/auth';
import {
  BillingCreateSubscription,
  BillingGetMySubscription,
  BillingDeactivateSubscription,
  BillingRenewSubscription,
} from '@app/contracts';

@Controller('subscriptions')
@UseGuards(AuthGuard)
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  // Create a subscription for the authenticated user
  @Post()
  @HttpCode(200)
  async createSubscription(
    @Body() dto: BillingCreateSubscription.Request,
    @GetUserId() userId: string,
  ): Promise<BillingCreateSubscription.Response> {
    const subscription = await this.subscriptionService.createSubscription(userId, dto);

    return { subscription };
  }

  // Get current subscription of the user
  @Get('me')
  async getMySubscription(@GetUserId() userId: string): Promise<BillingGetMySubscription.Response> {
    const subscription = await this.subscriptionService.getActiveSubscription(userId);

    return { subscription };
  }

  // Deactivate user's active subscription
  @Patch('deactivate')
  async deactivateSubscription(@GetUserId() userId: string): Promise<BillingDeactivateSubscription.Response> {
    const subscription = await this.subscriptionService.deactivateSubscription(userId);
    return { subscription };
  }

  // Renew user's active subscription
  @Patch('renew')
  async renewSubscription(@GetUserId() userId: string): Promise<BillingRenewSubscription.Response> {
    const subscription = await this.subscriptionService.renewSubscription(userId);
    return { subscription };
  }
}
