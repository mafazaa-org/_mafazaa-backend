import {
	Controller,
	Get,
	Post,
	Delete,
	Body,
	Param,
	Query,
	UseGuards,
	Req,
} from '@nestjs/common';
import { ChatService } from './services/chat.service';
import { ChatCreateDto } from './dtos/chat.create.dto';
import { IsObjectIdPipe } from '@nestjs/mongoose';
import { Roles } from '../../common/decorators';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { RoleGuard } from '../auth/guards/role.guard';

@UseGuards(JwtGuard, RoleGuard)
@Controller('chats')
export class ChatController {
	constructor(private readonly chatService: ChatService) {}

	// GET /chats - get all chats
	@Roles('admin')
	@Get()
	async getAllChats() {
		const chats = await this.chatService.getChatsWhichContainMessages();
		return {
			success: true,
			message: 'Chats are read successfully',
			data: chats,
		};
	}

	// GET /chats/me - get all chats of user
	@Roles('client')
	@Get('me')
	async getChatsByUser(@Req() req) {
		const chat = await this.chatService.getOrCreate(req.user.sub);
		return {
			success: true,
			message: 'Chat is read successfully',
			data: chat,
		};
	}

	// GET /chats/:id - get chat by id
	// @Roles('admin')
	// @Get(':id')
	// async getChatById(@Param('id', IsObjectIdPipe) chatId: string) {
	// 	const chat = await this.chatService.getChatById(chatId);
	// 	return {
	// 		success: true,
	// 		message: 'Chat is read successfully',
	// 		data: chat,
	// 	};
	// }
}
