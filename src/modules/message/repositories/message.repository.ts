import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model } from 'mongoose';
import { Message } from '../entities/message.entity';
import { IMessage } from '../interfaces/message.interface';

@Injectable()
export class MessageRepository {
  constructor(@InjectModel(Message.name) private model: Model<Message>) {}

  async create(data: IMessage): Promise<Message> {
    const created = new this.model(data);
    return created.save();
  }

  async findAll(): Promise<FlattenMaps<Message>[]> {
    return this.model.find().lean().exec();
  }

  async findById(id: string): Promise<FlattenMaps<Message> | null> {
    return this.model.findById(id).lean().exec();
  }

  async update(id: string, data: Partial<IMessage>) : Promise<FlattenMaps<Message> | null>{
    return this.model.findByIdAndUpdate(id, data).lean().exec();
  }

  async delete(id: string) : Promise<FlattenMaps<Message> | null>{
    return this.model.findByIdAndDelete(id).lean().exec();
  }
}
