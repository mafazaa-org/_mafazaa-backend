import { Injectable } from '@nestjs/common';
import { ChatRepository } from '../repositories/chat.repository';
import { ChatNotFoundException } from '../exceptions/chat.exceptions';
import { ChatCreateDto } from '../dtos/chat.create.dto';
import { Chat } from '../entities/chat.entity';
import { FlattenMaps, Types } from 'mongoose';
import { IChatWithUnreadCount } from '../interfaces';

@Injectable()
export class ChatService {
	constructor(private readonly chatRepository: ChatRepository) {}

	async getOrCreate(userId: string): Promise<IChatWithUnreadCount> {
		let chat: any = await this.chatRepository.findChatSummaryForUser(userId);
		if (!chat) {
			chat = await this.chatRepository.create({
				userId,
			});
			return { ...chat, unreadCount: 0 };
		}
		return chat;
	}

	async getChatsWhichContainMessages() : Promise<IChatWithUnreadCount[]> {
		return await this.chatRepository.findActiveChatsSummariesForAdmin();
	}
}
