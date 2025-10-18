import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ChatService } from './services/chat.service';
import { ChatCreateDto } from './dtos/chat.create.dto';
import { ChatUpdateDto } from './dtos/chat.update.dto';

@Controller('chats')
export class ChatController {
  constructor(private readonly service: ChatService) {}

  @Post()
  create(@Body() dto: ChatCreateDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: ChatUpdateDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
