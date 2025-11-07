import { Injectable } from '@nestjs/common';
import { ChatRepository } from '../repositories/chat.repository';
import {
	ChatNotFoundException,
	MessageNotFoundException,
} from '../exceptions/chat.exceptions';
import { ChatCreateDto } from '../dtos/chat.create.dto';
import { CreateMessageDto } from '../dtos/message.create.dto';
import { UpdateMessageDto } from '../dtos/message.update.dto';
import { Chat } from '../entities/chat.entity';
import { Message } from '../entities/message.entity';
import { FlattenMaps } from 'mongoose';

@Injectable()
export class ChatService {
	constructor(private readonly chatRepository: ChatRepository) {}

	// Chat Methods

	async createChat(createChatDto: ChatCreateDto): Promise<Chat> {
		return this.chatRepository.createChat(createChatDto);
	}

	async getAllChats(): Promise<FlattenMaps<Chat>[]> {
		return this.chatRepository.findAllChats();
	}

	async getChatById(id: string): Promise<FlattenMaps<Chat>> {
		const entity = await this.chatRepository.findChatById(id);
		if (!entity) throw new ChatNotFoundException(id);
		return entity;
	}

	async getChatsByUser(userId: string): Promise<FlattenMaps<Chat>[]> {
		return this.chatRepository.findChatsByUserId(userId);
	}

	async deleteChat(chatId: string): Promise<FlattenMaps<Chat>> {
		const chat = await this.chatRepository.delete(chatId);
		if (!chat) {
			throw new ChatNotFoundException(chatId);
		}
		return chat;
	}

	// Message Methods
	async sendMessage(
		chatId: string,
		createMessageDto: CreateMessageDto,
	): Promise<Message> {
		const chat = await this.chatRepository.findChatById(chatId);
		if (!chat) {
			throw new ChatNotFoundException(chatId);
		}
		return this.chatRepository.createMessage(chatId, createMessageDto);
	}

	async editMessage(
		messageId: string,
		updateMessageDto: UpdateMessageDto,
	): Promise<FlattenMaps<Message>> {
		const message = await this.chatRepository.findMessageById(messageId);
		if (!message) {
			throw new MessageNotFoundException(messageId);
		}
		const updated = await this.chatRepository.updateMessage(
			messageId,
			updateMessageDto.text,
		);
		if (!updated) {
			throw new MessageNotFoundException(messageId);
		}
		return updated;
	}

	async getMessagesByChat(chatId: string): Promise<FlattenMaps<Message>[]> {
		const chat = await this.chatRepository.findChatById(chatId);
		if (!chat) {
			throw new ChatNotFoundException(chatId);
		}
		return this.chatRepository.findMessagesByChatId(chatId);
	}
}
