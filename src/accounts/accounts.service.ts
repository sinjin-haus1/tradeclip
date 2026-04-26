import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Account, AccountDocument } from './entities/account.entity';

@Injectable()
export class AccountsService {
  constructor(@InjectModel(Account.name) private accountModel: Model<AccountDocument>) {}

  async connect(userId: string, platform: string, accessToken: string, accountName: string, accountId: string): Promise<Account> {
    const existing = await this.accountModel.findOne({ userId, platform });
    if (existing) {
      existing.accessToken = accessToken;
      existing.accountName = accountName;
      existing.accountId = accountId;
      existing.isActive = true;
      return existing.save();
    }
    const account = new this.accountModel({ userId, platform, accessToken, accountName, accountId });
    return account.save();
  }

  async findAll(userId: string): Promise<Account[]> {
    return this.accountModel.find({ userId, isActive: true }).exec();
  }

  async disconnect(userId: string, platform: string): Promise<Account> {
    return this.accountModel.findOneAndUpdate({ userId, platform }, { isActive: false }, { new: true }).exec();
  }
}
