import { Injectable } from '@nestjs/common';
import { ChatRepository } from '../repositories/chat.repository';
import { ChatNotFoundException } from '../exceptions/chat.exceptions';
import { IChat } from '../interfaces/chat.interface';

@Injectable()
export class ChatService {
  constructor(private readonly repo: ChatRepository) {}

  async create(data: IChat) {
    return this.repo.create(data);
  }

  async findAll() {
    return this.repo.findAll();
  }

  async findOne(id: string) {
    const entity = await this.repo.findById(id);
    if (!entity) throw new ChatNotFoundException(id);
    return entity;
  }

  async update(id: string, data: Partial<IChat>) {
    const entity = await this.repo.update(id, data);
    if (!entity) throw new ChatNotFoundException(id);
    return entity;
  }

  async delete(id: string) {
    const entity = await this.repo.delete(id);
    if (!entity) throw new ChatNotFoundException(id);
    return entity;
  }
}
