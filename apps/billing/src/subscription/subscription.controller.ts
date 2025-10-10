import { Body, Controller, Get, HttpCode, Patch, Post, UseGuards } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import { AuthGuard, GetUserId } from '@app/auth';
import {
  SubscriptionCreate,
  SubscriptionGetMy,
  SubscriptionDeactivate,
  SubscriptionRenew,
} from '@app/contracts';

@Controller('subscriptions')
@UseGuards(AuthGuard)
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  // Create a subscription for the authenticated user
  @Post()
  @HttpCode(200)
  async createSubscription(
    @Body() dto: SubscriptionCreate.Request,
    @GetUserId() userId: string,
  ): Promise<SubscriptionCreate.Response> {
    const subscription = await this.subscriptionService.createSubscription(userId, dto);

    return { subscription };
  }

  // Get current subscription of the user
  @Get('my')
  async getMySubscription(@GetUserId() userId: string): Promise<SubscriptionGetMy.Response> {
    const subscription = await this.subscriptionService.getActiveSubscription(userId);

    return { subscription };
  }

  @Patch('deactivate')
  async deactivateSubscription(@GetUserId() userId: string): Promise<SubscriptionDeactivate.Response> {
    const subscription = await this.subscriptionService.deactivateSubscription(userId);
    return { subscription };
  }

  @Patch('renew')
  async renewSubscription(@GetUserId() userId: string): Promise<SubscriptionRenew.Response> {
    const subscription = await this.subscriptionService.renewSubscription(userId);
    return { subscription };
  }
}
