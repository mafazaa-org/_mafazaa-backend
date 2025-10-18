import { Injectable } from '@nestjs/common';
import { MessageRepository } from '../repositories/message.repository';
import { MessageNotFoundException } from '../exceptions/message.exceptions';
import { IMessage } from '../interfaces/message.interface';

@Injectable()
export class MessageService {
  constructor(private readonly repo: MessageRepository) {}

  async create(data: IMessage) {
    return this.repo.create(data);
  }

  async findAll() {
    return this.repo.findAll();
  }

  async findOne(id: string) {
    const entity = await this.repo.findById(id);
    if (!entity) throw new MessageNotFoundException(id);
    return entity;
  }

  async update(id: string, data: Partial<IMessage>) {
    const entity = await this.repo.update(id, data);
    if (!entity) throw new MessageNotFoundException(id);
    return entity;
  }

  async delete(id: string) {
    const entity = await this.repo.delete(id);
    if (!entity) throw new MessageNotFoundException(id);
    return entity;
  }
}
