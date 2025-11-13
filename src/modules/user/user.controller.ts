import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Patch,
} from '@nestjs/common';
import { UserService } from './services/user.service';
import { UserCreateDto } from './dtos/user.create.dto';
import { UserUpdateDto } from './dtos/user.update.dto';
import { IsObjectIdPipe } from '@nestjs/mongoose';

@Controller('users')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post()
  async create(@Body() dto: UserCreateDto) {
    const user = await this.service.create(dto);
    return {
      success: true,
      message: 'User is created successfully',
      data: user,
    };
  }

  @Get()
  async findAll() {
    const users = await this.service.findAll();
    return {
      success: true,
      message: 'Users are read successfully',
      data: users,
    };
  }

  @Get(':id')
  async findOne(@Param('id', IsObjectIdPipe) id: string) {
    const user = await this.service.findOne(id);
    return {
      success: true,
      message: 'User is read successfully',
      data: user,
    };
  }

  @Patch(':id')
  async update(@Param('id', IsObjectIdPipe) id: string, @Body() dto: UserUpdateDto) {
    const user = await this.service.update(id, dto);
    return {
      success: true,
      message: 'User is updated successfully',
      data: user,
    };
  }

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
