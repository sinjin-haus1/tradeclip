import { ObjectType, Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsUrl } from 'class-validator';

@InputType()
export class CreateJobInput {
  @Field()
  @IsNotEmpty()
  userId: string;

  @Field()
  @IsNotEmpty()
  tradeType: string;

  @Field()
  @IsUrl()
  beforeImageUrl: string;

  @Field()
  @IsUrl()
  afterImageUrl: string;

  @Field({ nullable: true })
  @IsOptional()
  jobTitle?: string;

  @Field({ nullable: true })
  @IsOptional()
  jobDescription?: string;

  @Field({ nullable: true })
  @IsOptional()
  city?: string;

  @Field({ nullable: true })
  @IsOptional()
  style?: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  tags?: string[];
}

@ObjectType()
export class JobResponse {
  @Field(() => [String], { nullable: true })
  errors?: string[];

  @Field({ nullable: true })
  job?: any;
}
