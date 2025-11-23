import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { UserNotFoundException } from '../exceptions/user.exceptions';
import { IUser } from '../interfaces/user.interface';
import { UserCreateDto } from '../dtos/user.create.dto';

@Injectable()
export class UserService {
  constructor(private readonly repo: UserRepository) {}

  async create(data: Partial<IUser>) {
    return this.repo.create(data);
  }

  async findAll() {
    return this.repo.findAll();
  }

  async findOne(id: string) {
    const user = await this.repo.findById(id);
    if (!user) throw new UserNotFoundException(id);
    return user;
  }

  async update(id: string, data: Partial<IUser>) {
    const user = await this.repo.update(id, data);
    if (!user) throw new UserNotFoundException(id);
    return user;
  }

  async delete(id: string) {
    const user = await this.repo.delete(id);
    if (!user) throw new UserNotFoundException(id);
    return user;
  }

  async findMany(filters){
    return this.repo.findManyByFilters({name: filters.name})
  }
}
