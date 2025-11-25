import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
	@ApiProperty({
		type: String,
		description: 'Jwt token for the new user',
	})
	token: string;
}
