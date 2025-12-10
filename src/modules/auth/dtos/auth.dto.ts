import { ApiProperty } from '@nestjs/swagger';
import { UserDataDto } from 'src/modules/user/dtos/user.dto';

export class UserWithTokenDto extends UserDataDto {
	@ApiProperty({
		type: String,
		description: 'Jwt access token of user',
	})
	token: string;
}
