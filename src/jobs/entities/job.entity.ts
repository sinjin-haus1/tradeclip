import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type JobDocument = Job & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Job {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  userId: string;

  @Field()
  @Prop({ required: true })
  tradeType: string; // plumber, electrician, hvac, contractor

  @Field()
  @Prop({ required: true })
  beforeImageUrl: string;

  @Field()
  @Prop({ required: true })
  afterImageUrl: string;

  @Field()
  @Prop()
  jobTitle: string;

  @Field()
  @Prop()
  jobDescription: string;

  @Field()
  @Prop()
  city: string;

  @Field()
  @Prop({ default: 'PROFESSIONAL' })
  style: string; // PROFESSIONAL, ROUGH_AND_TUMBLE, MODERN, CLEAN, CONTRAST

  @Field()
  @Prop({ default: 'pending' })
  status: string; // pending, processing, completed, failed

  @Field(() => [String], { nullable: true })
  @Prop({ type: [String], default: [] })
  tags: string[];
}

export const JobSchema = SchemaFactory.createForClass(Job);
