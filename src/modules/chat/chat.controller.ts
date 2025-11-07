import {
	Controller,
	Get,
	Post,
	Patch,
	Delete,
	Body,
	Param,
	Query,
} from '@nestjs/common';
import { ChatService } from './services/chat.service';
import { ChatCreateDto } from './dtos/chat.create.dto';
import { CreateMessageDto } from './dtos/message.create.dto';
import { UpdateMessageDto } from './dtos/message.update.dto';

@Controller('chats')
export class ChatController {
	constructor(private readonly chatService: ChatService) {}

	// POST /chats - create a new chat
	@Post()
	create(@Body() dto: ChatCreateDto) {
		return this.chatService.createChat(dto);
	}

	// GET /chats - get all chats
	@Get()
	getAllChats() {
		return this.chatService.getAllChats();
	}

	// GET /chats/me - get all chats of user
	@Get('me')
	getChatsByUser(@Query('userId') userId: string) {
		return this.chatService.getChatsByUser(userId);
	}

	// DELETE /chats/:id - delete a chat
	@Delete(':id')
	delete(@Param('id') id: string) {
		return this.chatService.deleteChat(id);
	}

	// POST /chats/:id/messages - send message in chat
	@Post(':id/messages')
	sendMessage(
		@Param('id') id: string,
		@Body() createMessageDto: CreateMessageDto,
	) {
		return this.chatService.sendMessage(id, createMessageDto);
	}

	// PATCH /chats/:chatId/messages/:messageId - edit message
	@Patch(':chatId/messages/:messageId')
	editMessage(
		@Param('messageId') messageId: string,
		@Body() updateMessageDto: UpdateMessageDto,
	) {
		return this.chatService.editMessage(messageId, updateMessageDto);
	}

	// GET /chats/:id/messages - get all messages in a chat
	@Get(':id/messages')
	getMessagesByChat(@Param('id') chatId: string) {
		return this.chatService.getMessagesByChat(chatId);
	}
}
