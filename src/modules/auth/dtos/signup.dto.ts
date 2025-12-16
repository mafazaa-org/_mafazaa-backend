import { ApiProperty } from '@nestjs/swagger';
import { ResponseDto } from '../../../common/dtos';
import { UserWithTokenDto } from './auth.dto';


export class SignupResponseDto extends ResponseDto {
	@ApiProperty({
		type: UserWithTokenDto,
		description: 'User info with access token',
	})
	declare data: UserWithTokenDto;
}
