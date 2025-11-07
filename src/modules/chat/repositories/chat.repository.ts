import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model } from 'mongoose';
import { Chat } from '../entities/chat.entity';
import { Message } from '../entities/message.entity';
import { ChatCreateDto } from '../dtos/chat.create.dto';
import { CreateMessageDto } from '../dtos/message.create.dto';

@Injectable()
export class ChatRepository {
	constructor(
		@InjectModel(Chat.name) private chatModel: Model<Chat>,
		@InjectModel(Message.name) private messageModel: Model<Message>,
	) {}

	// Chat Methods

	async createChat(data: ChatCreateDto): Promise<Chat> {
		const newChat = new this.chatModel(data);
		return newChat.save();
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

	// Message Methods

	async createMessage(
		chatId: string,
		createMessageDto: CreateMessageDto,
	): Promise<Message> {
		const newMessage = new this.messageModel({
			chatId,
			...createMessageDto,
		});
		return newMessage.save();
	}

	async findMessagesByChatId(
		chatId: string,
	): Promise<FlattenMaps<Message>[]> {
		return this.messageModel
			.find({ chatId })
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
}
