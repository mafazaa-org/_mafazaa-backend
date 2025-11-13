import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model } from 'mongoose';
import { Chat } from '../entities/chat.entity';
import { ChatCreateDto } from '../dtos/chat.create.dto';

@Injectable()
export class ChatRepository {
	constructor(@InjectModel(Chat.name) private chatModel: Model<Chat>) {}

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
}
