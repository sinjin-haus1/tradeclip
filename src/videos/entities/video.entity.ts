import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type VideoDocument = Video & Document;

@ObjectType()
@Schema({ timestamps: true })
export class Video {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ required: true })
  jobId: string;

  @Field()
  @Prop({ required: true })
  userId: string;

  @Field()
  @Prop({ required: true })
  outputUrl: string;

  @Field()
  @Prop()
  thumbnailUrl: string;

  @Field()
  @Prop()
  duration: number;

  @Field()
  @Prop({ default: '9:16' })
  aspectRatio: string;

  @Field()
  @Prop({ default: 'pending' })
  status: string;

  @Field(() => [String], { nullable: true })
  @Prop({ type: [String], default: [] })
  platforms: string[];
}

export const VideoSchema = SchemaFactory.createForClass(Video);
