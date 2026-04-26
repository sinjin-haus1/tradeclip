import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';
import { Account } from './entities/account.entity';

@Resolver(() => Account)
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Query(() => [Account])
  async accounts(@Args('userId') userId: string) {
    return this.accountsService.findAll(userId);
  }

  @Mutation(() => Account)
  async connectAccount(
    @Args('userId') userId: string,
    @Args('platform') platform: string,
    @Args('accessToken') accessToken: string,
    @Args('accountName') accountName: string,
    @Args('accountId') accountId: string,
  ) {
    return this.accountsService.connect(userId, platform, accessToken, accountName, accountId);
  }

  @Mutation(() => Account)
  async disconnectAccount(@Args('userId') userId: string, @Args('platform') platform: string) {
    return this.accountsService.disconnect(userId, platform);
  }
}
