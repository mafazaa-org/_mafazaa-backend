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
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
	ChatGetResponseDto,
	ChatsGetResponseDto,
} from './dtos/chat.get.response.dto';

@ApiBearerAuth()
@UseGuards(JwtGuard, RoleGuard)
@Controller('chats')
export class ChatController {
	constructor(private readonly chatService: ChatService) {}

	// GET /chats - get all chats
	@ApiOperation({
		summary:
			'fetch all opened chats (only that contain messages) for admin',
	})
	@ApiResponse({
		status: 200,
		description: 'Chats are read successfully',
		type: ChatsGetResponseDto,
	})
	@ApiResponse({
		status: 403,
		description: 'Forbidden, this route is only for admins',
	})
	@ApiBearerAuth()
	@Roles('admin')
	@Get()
	async getChatsWhichContainMessages() {
		const chats = await this.chatService.getChatsWhichContainMessages();
		return {
			success: true,
			message: 'Chats are read successfully',
			data: chats,
		};
	}

	// GET /chats/me - get all chats of user
	@ApiOperation({
		summary: 'fetch the chat of client',
	})
	@ApiResponse({
		status: 200,
		description: 'Chats are read successfully',
		type: ChatGetResponseDto,
	})
	@ApiResponse({
		status: 403,
		description: 'Forbidden, this route is only for clients',
	})
	@ApiBearerAuth()
	@Roles('client')
	@Get('me')
	async getChatByUser(@Req() req) {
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
