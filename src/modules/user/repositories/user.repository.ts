import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model } from 'mongoose';
import { User } from '../entities/user.entity';
import { IUser } from '../interfaces/user.interface';

@Injectable()
export class UserRepository {
	constructor(@InjectModel(User.name) private model: Model<User>) {}

	async create(data: Partial<IUser>): Promise<User> {
		const created = new this.model(data);
		return (await created.save()).toObject();
	}

	async findAll(): Promise<FlattenMaps<User>[]> {
		return this.model.find().lean().exec();
	}

	async findById(id: string): Promise<FlattenMaps<User> | null> {
		return this.model.findById(id).lean().exec();
	}

	async update(
		id: string,
		data: Partial<IUser>,
	): Promise<FlattenMaps<User> | null> {
		return this.model
			.findByIdAndUpdate(id, data, { new: true })
			.lean()
			.exec();
	}

	async delete(id: string): Promise<FlattenMaps<User> | null> {
		return this.model.findByIdAndDelete(id).lean().exec();
	}

	async findManyByFilters(filters) {
		return this.model.find(filters).lean().exec();
	}

	async findUnique(filters: { _id: string } | { name: string }) {
		return this.model.findOne(filters).lean().exec();
	}
}
