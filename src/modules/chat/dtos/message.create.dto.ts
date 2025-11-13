import { IsEnum, IsMongoId, IsString } from 'class-validator';
import { MessageSenderEnum } from '../../../common';

export class CreateMessageDto {
	@IsString()
	@IsMongoId()
	chatId: string;

	@IsString()
	text: string;

	@IsEnum(MessageSenderEnum)
	sender: MessageSenderEnum;
}
