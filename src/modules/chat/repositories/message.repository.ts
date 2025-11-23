import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model, Types } from 'mongoose';
import { Message } from '../entities/message.entity';
import { CreateMessageDto } from '../dtos/message.create.dto';
import { MessageSenderEnum } from 'src/common';

@Injectable()
export class MessageRepository {
	constructor(
		@InjectModel(Message.name) private messageModel: Model<Message>,
	) {}

	// Message Methods

	async createMessage(createMessageDto: CreateMessageDto): Promise<Message> {
		const newMessage = new this.messageModel(createMessageDto);
		return newMessage.save();
	}

	async findMessagesByChatId(
		chatId: string,
	): Promise<FlattenMaps<Message>[]> {
		return this.messageModel
			.find({ chatId: new Types.ObjectId(chatId) })
			.sort({ createdAt: 1 })
			.lean()
			.exec();
	}

	async updateMessage(
		messageId: string,
		text: string,
	): Promise<FlattenMaps<Message> | null> {
		return this.messageModel
			.findByIdAndUpdate(
				messageId,
				{
					text,
					isEdited: true,
					updatedAt: new Date(),
				},
				{ new: true },
			)
			.lean()
			.exec();
	}

	async findMessageById(
		messageId: string,
	): Promise<FlattenMaps<Message> | null> {
		return this.messageModel.findById(messageId).lean().exec();
	}

	async deleteMessage(
		messageId: string,
	): Promise<FlattenMaps<Message> | null> {
		return this.messageModel.findByIdAndDelete(messageId).lean().exec();
	}

	async markAsRead(messagesOf: 'client' | 'admin'){
		this.messageModel.updateMany(
			{ sender: messagesOf, isRead: false },
			{ isRead: true },
		).exec();
	}
}
