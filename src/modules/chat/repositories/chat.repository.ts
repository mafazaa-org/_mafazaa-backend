import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, Types } from 'mongoose';
import { Chat } from '../entities/chat.entity';
import { ChatCreateDto } from '../dtos/chat.create.dto';
import { IChat, IChatRepository, IChatWithUnreadCount } from '../interfaces';

@Injectable()
export class ChatRepository implements IChatRepository {
	constructor(@InjectModel(Chat.name) private chatModel: Model<Chat>) {}

	async findOne(filter: Partial<IChat>): Promise<IChat> {
		let adapterFilter : any = filter;
		if (filter.userId) adapterFilter.userId = new Types.ObjectId(filter.userId)
		return this.chatModel.findOne(filter).lean() as unknown as IChat;
	}

	async create(data: ChatCreateDto): Promise<IChat> {
		return (
			await this.chatModel.create({
				data,
				userId: new Types.ObjectId(data.userId),
			})
		).toObject() as unknown as IChat;
	}


	async findActiveChatsSummariesForAdmin(): Promise<IChatWithUnreadCount[]> {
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

	async findChatSummaryForUser(
		userId: string,
	): Promise<IChatWithUnreadCount> {
		const chats = await this.chatModel
			.aggregate()
			.match({ userId: new Types.ObjectId(userId) })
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
		return chats[0] || null;
	}
}
