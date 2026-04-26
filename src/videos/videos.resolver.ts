import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { Video } from './entities/video.entity';

@Resolver(() => Video)
export class VideosResolver {
  constructor(private readonly videosService: VideosService) {}

  @Query(() => [Video])
  async videos(@Args('userId') userId: string) {
    return this.videosService.findAll(userId);
  }

  @Mutation(() => Video)
  async updateVideoStatus(@Args('id') id: string, @Args('status') status: string) {
    return this.videosService.updateStatus(id, status);
  }
}
