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
import { MessageService } from './services/message.service';
import { CreateMessageDto } from './dtos/message.create.dto';
import { UpdateMessageDto } from './dtos/message.update.dto';

@Controller('messages')
export class MessageController {
	constructor(private readonly messageService: MessageService) {}

	// POST /messages - send message in chat
	@Post('')
	sendMessage(@Body() createMessageDto: CreateMessageDto) {
		return this.messageService.sendMessage(createMessageDto);
	}

	// PATCH /messages/:id - edit a message
	@Patch(':id')
	editMessage(
		@Param('id') messageId: string,
		@Body() updateMessageDto: UpdateMessageDto,
	) {
		return this.messageService.editMessage(messageId, updateMessageDto);
	}

	// GET /messages?chatId=<chatId> - get all messages in a chat
	@Get()
	getMessagesByChat(@Query('chatId') chatId: string) {
		return this.messageService.getMessagesByChatId(chatId);
	}

	// DELETE /messages/:id - delete a message
	@Delete(':id')
	deleteMessage(@Param('id') messageId: string) {
		return this.messageService.deleteMessage(messageId);
	}
}
