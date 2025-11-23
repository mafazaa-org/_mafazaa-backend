import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model, Types } from 'mongoose';
import { Chat } from '../entities/chat.entity';
import { ChatCreateDto } from '../dtos/chat.create.dto';

@Injectable()
export class ChatRepository {
	constructor(@InjectModel(Chat.name) private chatModel: Model<Chat>) {}

	async createChat(data: ChatCreateDto): Promise<Chat> {
		return (await this.chatModel.create({ data, userId: new Types.ObjectId(data.userId) })).toObject();
	}

	async findAllChats(): Promise<FlattenMaps<Chat>[]> {
		return this.chatModel.find().lean().exec();
	}

	async findChatById(chatId: string): Promise<FlattenMaps<Chat> | null> {
		return this.chatModel.findById(chatId).lean().exec();
	}

	async findChatsByUserId(userId: string): Promise<FlattenMaps<Chat>[]> {
		return this.chatModel.find({ userId }).lean().exec();
	}

	async delete(chatId: string): Promise<FlattenMaps<Chat> | null> {
		return this.chatModel.findByIdAndDelete(chatId).lean().exec();
	}

	async findOne(
		filters: Partial<Record<'userId' | 'id', string>>,
		populateMessages = true,
	): Promise<FlattenMaps<Chat> | null> {
		let newFilter = { ...filters } as any;
		if (filters.id) {
			newFilter._id = new Types.ObjectId(filters.id);
		}
		const pipline = [{ $match: newFilter }] as any;
		if (populateMessages)
			pipline.push({
				$lookup: {
					from: 'messages',
					foreignField: 'chatId',
					as: 'messages',
					localField: '_id',
				},
			});
		const result = await this.chatModel.aggregate<Chat>(pipline).exec();
		const chat = result[0] as any;
		if (!chat) return null;
		const unreadMessages = chat.messages.filter(
			(m) => m.isRead == false,
		).length;
		return { ...chat, unreadMessages } as any;
	}

	// admin
	async findAll(): Promise<{ Chat; unreadCount }[]> {
		return this.chatModel
			.aggregate()
			.lookup({
				from: 'messages',
				let: { chatId: '$_id' },
				pipeline: [
					{ $match: { $expr: { $eq: ['$chatId', '$$chatId'] } } },
					{ $match: { isRead: false, sender: 'client' } },
				],
				as: 'unreadMessages',
			})
			.addFields({
				unreadCount: { $size: '$unreadMessages' },
			})
			.project({
				unreadMessages: 0,
			})
			.exec();
	}

	async findWhichContainMessages(): Promise<(Chat & { unreadCount })[]> {
		return this.chatModel
			.aggregate()
			.lookup({
				from: 'messages',
				let: { chatId: '$_id' },
				pipeline: [
					{ $match: { $expr: { $eq: ['$chatId', '$$chatId'] } } },
				],
				as: 'messages',
			})
			.match({
				$expr: { $ne: [{ $size: '$messages' }, 0 as 0] },
			})
			.addFields({
				unreadCount: {
					$size: {
						$filter: {
							input: '$messages',
							cond: {
								$expr: {
									$and: [
										{ $eq: ['$$this.isRead', false] },
										{ $eq: ['$$this.sender', 'client'] },
									],
								},
							},
						},
					},
				},
			})
			.project({
				messages: 0,
			})
			.sort({
				unreadCount: -1,
			})
			.exec() as any;
	}

	async findByUserId(userId: string){
		
		const chats = await this.chatModel
			.aggregate()
			.match({userId: new Types.ObjectId(userId)})
			.lookup({
				from: 'messages',
				localField: '_id',
				foreignField: 'chatId',
				as: 'messages',
			})
			.addFields({
				unreadCount: {
					$size: {
						$filter: {
							input: '$messages',
							cond: {
								$expr: {
									$and: [
										{ $eq: ['$$this.isRead', false] },
										{ $eq: ['$$this.sender', 'admin'] },
									],
								},
							},
						},
					},
				},
			})
			.project({
				messages: 0,
			})
			.exec();
		return chats[0] || null
	}
}
