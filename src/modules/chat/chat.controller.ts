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

	// POST /chats - create a new chat
	// @Post()
	// async create(@Body() dto: ChatCreateDto) {
	// 	const chat = await this.chatService.createChat(dto);
	// 	return {
	// 		success: true,
	// 		message: 'Chat is created successfully',
	// 		data: chat,
	// 	};
	// }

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


	// DELETE /chats/:id - delete a chat
	// @Delete(':id')
	// async delete(@Param('id', IsObjectIdPipe) id: string) {
	// 	const chat = await this.chatService.deleteChat(id);
	// 	return {
	// 		success: true,
	// 		message: 'Chat is deleted successfully',
	// 		data: chat,
	// 	};
	// }
}
