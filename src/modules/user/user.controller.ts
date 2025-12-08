import {
	Controller,
	Get,
	Post,
	Delete,
	Body,
	Param,
	Patch,
	UseGuards,
	Req,
} from '@nestjs/common';
import { UserService } from './services/user.service';
import { UserCreateDto } from './dtos/user.create.dto';
import { UserUpdateDto } from './dtos/user.update.dto';
import { IsObjectIdPipe } from '@nestjs/mongoose';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { RoleGuard } from '../auth/guards/role.guard';
import { Roles } from '../../common/decorators';

@UseGuards(JwtGuard, RoleGuard)
@Controller('users')
export class UserController {
	constructor(private readonly service: UserService) {}

	@Roles('admin')
	@Post()
	async create(@Body() dto: UserCreateDto) {
		const user = await this.service.create(dto);
		return {
			success: true,
			message: 'User is created successfully',
			data: user,
		};
	}

	@Roles('admin')
	@Get()
	async findAll() {
		const users = await this.service.findAll();
		return {
			success: true,
			message: 'Users are read successfully',
			data: users,
		};
	}

	@Roles('admin', 'client')
	@Get(':id')
	async findOne(@Param('id', IsObjectIdPipe) id: string, @Req() req) {
		const user = await this.service.findOne(id, req.user);
		return {
			success: true,
			message: 'User is read successfully',
			data: user,
		};
	}

	@Roles('admin', 'client')
	@Patch(':id')
	async update(
		@Param('id', IsObjectIdPipe) id: string,
		@Body() dto: UserUpdateDto,
		@Req() req,
	) {
		const user = await this.service.update(id, dto, req.user);
		return {
			success: true,
			message: 'User is updated successfully',
			data: user,
		};
	}

	@Roles('admin')
	@Delete(':id')
	async delete(@Param('id', IsObjectIdPipe) id: string) {
		const user = await this.service.delete(id);
		return {
			success: true,
			message: 'User is deleted successfully',
			data: user,
		};
	}
}
