import { ApiProperty } from '@nestjs/swagger';

export abstract class ResponseDto {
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
		description: 'Data of the response',
	})
	data;
}
