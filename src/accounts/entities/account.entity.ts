import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type AccountDocument = Account & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Account {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  userId: string;

  @Field()
  @Prop({ required: true })
  platform: string; // tiktok, instagram, youtube

  @Field()
  @Prop()
  accessToken: string;

  @Field()
  @Prop()
  refreshToken: string;

  @Field()
  @Prop()
  accountName: string;

  @Field()
  @Prop()
  accountId: string;

  @Field()
  @Prop({ default: true })
  isActive: boolean;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
