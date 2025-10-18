import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model } from 'mongoose';
import { Chat } from '../entities/chat.entity';
import { IChat } from '../interfaces/chat.interface';

@Injectable()
export class ChatRepository {
  constructor(@InjectModel(Chat.name) private model: Model<Chat>) {}

  async create(data: IChat): Promise<Chat> {
    const created = new this.model(data);
    return created.save();
  }

  async findAll(): Promise<FlattenMaps<Chat>[]> {
    return this.model.find().lean().exec();
  }

  async findById(id: string): Promise<FlattenMaps<Chat> | null> {
    return this.model.findById(id).lean().exec();
  }

  async update(id: string, data: Partial<IChat>) : Promise<FlattenMaps<Chat> | null>{
    return this.model.findByIdAndUpdate(id, data).lean().exec();
  }

  async delete(id: string) : Promise<FlattenMaps<Chat> | null>{
    return this.model.findByIdAndDelete(id).lean().exec();
  }
}
