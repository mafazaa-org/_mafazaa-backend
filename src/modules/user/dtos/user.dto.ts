import { ApiProperty } from '@nestjs/swagger';
import { UsersRoles } from '../../../common';

export class UserDataDto {
	@ApiProperty({
		type: String,
		description: 'Object id',
		example: '6874cebb433d882d8ac3abde',
	})
	_id;

	@ApiProperty({
		type: String,
		description: 'User name',
		example: 'ahmed_mohamed',
	})
	name;

	@ApiProperty({
		type: Boolean,
		description: 'Are user account is guest account',
		example: true,
	})
	isGuest;

	@ApiProperty({
		type: String,
		enum: UsersRoles,
		description: 'User Role',
		example: 'client',
	})
	role;
}
