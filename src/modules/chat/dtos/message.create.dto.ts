import { IsEnum, IsMongoId, IsString } from 'class-validator';
import { MessageSenderEnum } from '../../../common';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMessageDto {
	@ApiProperty({
		type: String,
		description: 'the chat id that message belongs to',
	})
	@IsString()
	@IsMongoId()
	chatId: string;

	@ApiProperty({
		type: String,
		description: 'text of the message',
	})
	@IsString()
	text: string;

	@ApiProperty({
		type: String,
		description: 'the sender of the message either admin or client',
		enum: MessageSenderEnum,
	})
	@IsEnum(MessageSenderEnum)
	sender: MessageSenderEnum;
}
