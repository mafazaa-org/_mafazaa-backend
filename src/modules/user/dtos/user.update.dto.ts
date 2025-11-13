import { IsEnum, IsOptional, IsString } from 'class-validator';
import { UsersRoles } from '../../../common';

export class UserUpdateDto {
  @IsString()
  @IsOptional()
  name;

  @IsEnum(UsersRoles)
  @IsOptional()
  role;
}