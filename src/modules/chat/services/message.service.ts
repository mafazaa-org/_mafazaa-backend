import { Injectable } from '@nestjs/common';
import { ChatRepository } from '../repositories/chat.repository';
import { MessageRepository } from '../repositories/message.repository';

import {
	ChatNotFoundException,
	MessageNotFoundException,
} from '../exceptions/chat.exceptions';
import { CreateMessageDto } from '../dtos/message.create.dto';
import { UpdateMessageDto } from '../dtos/message.update.dto';
import { Message } from '../entities/message.entity';
import { FlattenMaps } from 'mongoose';

@Injectable()
export class MessageService {
	constructor(
		private readonly messageRepository: MessageRepository,
		private readonly chatRepository: ChatRepository,
	) {}

	async sendMessage(createMessageDto: CreateMessageDto): Promise<Message> {
		const chat = await this.chatRepository.findChatById(
			createMessageDto.chatId,
		);
		if (!chat) throw new ChatNotFoundException(createMessageDto.chatId);
		return this.messageRepository.createMessage(createMessageDto);
	}

	async editMessage(
		messageId: string,
		updateMessageDto: UpdateMessageDto,
	): Promise<FlattenMaps<Message>> {
		const message = await this.messageRepository.findMessageById(messageId);
		if (!message) throw new MessageNotFoundException(messageId);

		const updated = await this.messageRepository.updateMessage(
			messageId,
			updateMessageDto.text,
		);
		if (!updated) throw new MessageNotFoundException(messageId);

		return updated;
	}

	async getMessagesByChatId(chatId: string): Promise<FlattenMaps<Message>[]> {
		const chat = await this.chatRepository.findChatById(chatId);
		if (!chat) throw new ChatNotFoundException(chatId);
		const messages = await this.messageRepository.findMessagesByChatId(chatId);
		this.messageRepository.markAsRead('client')
		return messages
	}

	async deleteMessage(messageId: string): Promise<FlattenMaps<Message>> {
		const message = await this.messageRepository.deleteMessage(messageId);
		if (!message) throw new MessageNotFoundException(messageId);
		return message;
	}

	async getManyByUserId(userId: string){
		const chat = await this.chatRepository.findByUserId(userId);
		if (!chat) {
			await this.chatRepository.createChat({userId})
			return []};
		const messages = await this.messageRepository.findMessagesByChatId(chat._id.toString());
		this.messageRepository.markAsRead('admin')
		return messages
	}
}
