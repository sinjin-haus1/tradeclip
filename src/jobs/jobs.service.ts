import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Job, JobDocument } from './entities/job.entity';
import { CreateJobInput } from './dto/job.dto';

@Injectable()
export class JobsService {
  constructor(@InjectModel(Job.name) private jobModel: Model<JobDocument>) {}

  async create(createJobInput: CreateJobInput): Promise<Job> {
    const job = new this.jobModel(createJobInput);
    return job.save();
  }

  async findAll(userId: string): Promise<Job[]> {
    return this.jobModel.find({ userId }).exec();
  }

  async findOne(id: string): Promise<Job> {
    return this.jobModel.findById(id).exec();
  }

  async updateStatus(id: string, status: string): Promise<Job> {
    return this.jobModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }
}
