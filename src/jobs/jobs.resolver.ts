import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { JobsService } from './jobs.service';
import { Job } from './entities/job.entity';
import { CreateJobInput, JobResponse } from './dto/job.dto';

@Resolver(() => Job)
export class JobsResolver {
  constructor(private readonly jobsService: JobsService) {}

  @Mutation(() => JobResponse)
  async createJob(@Args('input') input: CreateJobInput) {
    try {
      const job = await this.jobsService.create(input);
      return { job };
    } catch (e) {
      return { errors: [e.message], job: null };
    }
  }

  @Query(() => [Job])
  async jobs(@Args('userId') userId: string) {
    return this.jobsService.findAll(userId);
  }

  @Query(() => Job, { nullable: true })
  async job(@Args('id') id: string) {
    return this.jobsService.findOne(id);
  }

  @Mutation(() => Job)
  async updateJobStatus(@Args('id') id: string, @Args('status') status: string) {
    return this.jobsService.updateStatus(id, status);
  }
}
