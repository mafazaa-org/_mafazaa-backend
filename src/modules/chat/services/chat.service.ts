import { Injectable } from '@nestjs/common';
import { ChatRepository } from '../repositories/chat.repository';
import { ChatNotFoundException } from '../exceptions/chat.exceptions';
import { ChatCreateDto } from '../dtos/chat.create.dto';
import { Chat } from '../entities/chat.entity';
import { FlattenMaps, Types } from 'mongoose';

@Injectable()
export class ChatService {
	constructor(private readonly chatRepository: ChatRepository) {}

	async createChat(createChatDto: ChatCreateDto): Promise<Chat> {
		return this.chatRepository.createChat(createChatDto);
	}

	async getAllChats(): Promise<FlattenMaps<Chat>[]> {
		return this.chatRepository.findAllChats();
	}

	// async getChatById(id: string): Promise<FlattenMaps<Chat>> {
	// 	const chat = await this.chatRepository.findOne({id});
	// 	if (!chat) throw new ChatNotFoundException(id);
	// 	return chat;
	// }

	async getChatsByUser(userId: string): Promise<FlattenMaps<Chat>[]> {
		return this.chatRepository.findChatsByUserId(userId);
	}

	async deleteChat(chatId: string): Promise<FlattenMaps<Chat>> {
		const chat = await this.chatRepository.delete(chatId);
		if (!chat) throw new ChatNotFoundException(chatId);
		return chat;
	}

	async getOrCreate(userId: string): Promise<FlattenMaps<Chat>> {
		let chat: any = await this.chatRepository.findByUserId(userId);
		if (!chat) {
			chat = await this.chatRepository.createChat({
				userId,
			});
			return { ...chat, unreadCount: 0 };
		}
		return chat;
	}

	async getChatsWhichContainMessages() {
		return await this.chatRepository.findWhichContainMessages();
	}
}
