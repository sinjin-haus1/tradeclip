import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { SocialService, PostResult } from './social.service';

@Resolver()
export class SocialResolver {
  constructor(private readonly socialService: SocialService) {}

  @Mutation(() => PostResult)
  async postToTikTok(@Args('videoUrl') videoUrl: string, @Args('caption') caption: string) {
    return this.socialService.postToTikTok(videoUrl, caption);
  }

  @Mutation(() => PostResult)
  async postToInstagram(@Args('videoUrl') videoUrl: string, @Args('caption') caption: string) {
    return this.socialService.postToInstagram(videoUrl, caption);
  }

  @Mutation(() => PostResult)
  async postToYouTube(
    @Args('videoUrl') videoUrl: string,
    @Args('title') title: string,
    @Args('description') description: string,
  ) {
    return this.socialService.postToYouTube(videoUrl, title, description);
  }
}
