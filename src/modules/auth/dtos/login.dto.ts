import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { ResponseDto } from '../../../common/dtos';
import { UserWithTokenDto } from './auth.dto';

export class loginDto {
	@ApiProperty({
		type: String,
		description: 'name of the user',
		example: 'ahmed',
	})
	@IsString()
	name: string;

	@ApiProperty({
		type: String,
		description: 'password of the user',
		example: 'password123',
	})
	@IsString()
	@MaxLength(36)
	@MinLength(8)
	password: string;
}

export class LoginResponseDto extends ResponseDto {
	@ApiProperty({
		type: UserWithTokenDto,
		description: 'User info with access token',
	})
	declare data: UserWithTokenDto;
}
