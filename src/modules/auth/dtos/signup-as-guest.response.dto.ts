import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../../modules/user/entities/user.entity';

class SignupAsGuestResponseDataDto extends User {
	@ApiProperty({
		type: String,
		description: 'Jwt access token of user',
	})
	token: string;
}

export class SignupAsGuestResponseDto {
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
		type: SignupAsGuestResponseDataDto,
		description: 'Data of the new user',
	})
	data: SignupAsGuestResponseDataDto;
}
