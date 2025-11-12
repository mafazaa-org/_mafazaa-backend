import {
	Controller,
	Get,
	Post,
	Delete,
	Body,
	Param,
	Query,
} from '@nestjs/common';
import { ChatService } from './services/chat.service';
import { ChatCreateDto } from './dtos/chat.create.dto';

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

	// GET /chats/:id - get chat by id
	@Get(':id')
	getChatById(@Param('id') chatId: string) {
		return this.chatService.getChatById(chatId);
	}

	// DELETE /chats/:id - delete a chat
	@Delete(':id')
	delete(@Param('id') id: string) {
		return this.chatService.deleteChat(id);
	}
}
