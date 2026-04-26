import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video, VideoDocument } from './entities/video.entity';

@Injectable()
export class VideosService {
  constructor(@InjectModel(Video.name) private videoModel: Model<VideoDocument>) {}

  async create(jobId: string, userId: string, outputUrl: string): Promise<Video> {
    const video = new this.videoModel({ jobId, userId, outputUrl, status: 'completed' });
    return video.save();
  }

  async findAll(userId: string): Promise<Video[]> {
    return this.videoModel.find({ userId }).exec();
  }

  async updateStatus(id: string, status: string): Promise<Video> {
    return this.videoModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }
}
