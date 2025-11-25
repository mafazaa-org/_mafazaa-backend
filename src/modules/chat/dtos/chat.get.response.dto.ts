import { ApiProperty } from '@nestjs/swagger';
import { ChatResponseDto } from './chat.response.dto';

export class ChatsGetResponseDto {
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
		type: [ChatResponseDto],
	})
	data: ChatResponseDto[];
}

export class ChatGetResponseDto {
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
		type: ChatResponseDto,
	})
	data: ChatResponseDto;
}
