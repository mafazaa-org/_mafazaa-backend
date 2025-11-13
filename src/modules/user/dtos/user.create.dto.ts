import { IsEnum, IsString } from 'class-validator';
import { UsersRoles } from '../../../common';

export class UserCreateDto {
  @IsString()
  name;

  @IsEnum(UsersRoles)
  role;
}