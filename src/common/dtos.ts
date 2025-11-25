import { ApiProperty } from '@nestjs/swagger';

export class ResponseDto<T> {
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
		description: 'data',
	})
	data: T;
}
