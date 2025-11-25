import {
	Controller,
	Get,
	Post,
	Patch,
	Delete,
	Body,
	Param,
	Query,
	UseGuards,
	Req,
} from '@nestjs/common';
import { MessageService } from './services/message.service';
import { CreateMessageDto } from './dtos/message.create.dto';
import { UpdateMessageDto } from './dtos/message.update.dto';
import { IsObjectIdPipe } from '@nestjs/mongoose';
import { Roles } from '../../common/decorators';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { RoleGuard } from '../auth/guards/role.guard';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { Message } from './entities/message.entity';
import { MessagesGetResponseDto } from './dtos/message.response.dto';

@UseGuards(JwtGuard, RoleGuard)
@Controller('messages')
export class MessageController {
	constructor(private readonly messageService: MessageService) {}

	// POST /messages - send message in chat
	@ApiOperation({
		summary: 'send a message ',
		description: 'create a message and deliver it to the target chat',
	})
	@ApiBody({
		type: CreateMessageDto
	})
	@ApiResponse({
		status: 201,
		description: 'Message is sent successfully',
		type: Message,
	})
	@ApiResponse({
		status: 403,
		description: 'Forbidden, token is not valid',
	})
	@Roles('admin', 'client')
	@Post()
	async sendMessage(@Body() createMessageDto: CreateMessageDto) {
		const message = await this.messageService.sendMessage(createMessageDto);
		return {
			success: true,
			message: 'Message is created successfully',
			data: message,
		};
	}

	// PATCH /messages/:id - edit a message
	// @Patch(':id')
	// async editMessage(
	// 	@Param('id', IsObjectIdPipe) messageId: string,
	// 	@Body() updateMessageDto: UpdateMessageDto,
	// ) {
	// 	const message = await this.messageService.editMessage(
	// 		messageId,
	// 		updateMessageDto,
	// 	);
	// 	return {
	// 		success: true,
	// 		message: 'Message is updated successfully',
	// 		data: message,
	// 	};
	// }

	// GET /messages?chatId=<chatId> - get all messages in a chat
	@ApiOperation({
		summary: 'get the message of specific chat (require chatId query)',
	})
	@ApiResponse({
		status: 200,
		description: 'Message is read successfully',
		type: MessagesGetResponseDto,
	})
	@ApiResponse({
		status: 403,
		description: 'Forbidden, this route for admin only',
	})
	@ApiQuery({
		name: 'chatId',
		type: String,
		required: true
	})
	@ApiBearerAuth()
	@Roles('admin')
	@Get()
	async getMessagesByChat(@Query('chatId') chatId: string) {
		const messages = await this.messageService.getMessagesByChatId(chatId);
		return {
			success: true,
			message: 'Message is read successfully',
			data: messages,
		};
	}

	@ApiOperation({
		summary: 'get the message of the user',
	})
	@ApiResponse({
		status: 200,
		description: 'Message is read successfully',
		type: MessagesGetResponseDto,
	})
	@ApiResponse({
		status: 403,
		description: 'Forbidden, this route is for user only',
	})
	@ApiBearerAuth()
	@Roles('client')
	@Get('me')
	async getMyMessages(@Req() req) {
		const messages = await this.messageService.getManyByUserId(
			req.user.sub,
		);
		return {
			success: true,
			message: 'Message is read successfully',
			data: messages,
		};
	}

	// DELETE /messages/:id - delete a message
	// @Delete(':id')
	// async deleteMessage(@Param('id', IsObjectIdPipe) messageId: string) {
	// 	const message = await this.messageService.deleteMessage(messageId);
	// 	return {
	// 		success: true,
	// 		message: 'Message is deleted successfully',
	// 		data: message,
	// 	};
	// }
}
