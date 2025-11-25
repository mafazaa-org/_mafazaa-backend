import { ApiProperty } from '@nestjs/swagger';
import { Message } from '../entities/message.entity';

export class MessagesGetResponseDto {
	@ApiProperty({
		type: 'boolean',
		example: 'true',
	})
	success: boolean;

	@ApiProperty({
		type: 'string',
	})
	message: string;

	@ApiProperty({
		type: [Message],
	})
	data: Message[];
}
