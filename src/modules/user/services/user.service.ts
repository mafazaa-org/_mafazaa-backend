import { ForbiddenException, Injectable } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { UserNotFoundException } from '../exceptions/user.exceptions';
import { IUser, IUserFromToken } from '../interfaces/user.interface';
import { UserCreateDto } from '../dtos/user.create.dto';
import { UsersRoles } from '../../../common';

@Injectable()
export class UserService {
	constructor(private readonly repo: UserRepository) {}

	async create(data: Partial<IUser>) {
		return this.repo.create(data);
	}

	async findAll() {
		return this.repo.findAll();
	}

	async findOne(id: string, user: IUserFromToken) {
		if (user.role == UsersRoles.CLIENT && user.sub != id)
			throw new ForbiddenException('Forbidden resource');
		const data = await this.repo.findById(id);
		if (!data) throw new UserNotFoundException(id);
		return data;
	}

	async update(id: string, data: Partial<IUser>, user: IUserFromToken) {
		if (user.role == UsersRoles.CLIENT && user.sub != id)
			throw new ForbiddenException('Forbidden resource');
		const updatedData = await this.repo.update(id, data);
		if (!updatedData) throw new UserNotFoundException(id);
		return updatedData;
	}

	async delete(id: string) {
		const user = await this.repo.delete(id);
		if (!user) throw new UserNotFoundException(id);
		return user;
	}

	async findMany(filters) {
		return this.repo.findManyByFilters({ name: filters.name });
	}

	async findUnique(filters: { _id: string } | { name: string }) {
		return this.repo.findUnique(filters);
	}
}
