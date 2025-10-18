import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { MessageService } from './services/message.service';
import { MessageCreateDto } from './dtos/message.create.dto';
import { MessageUpdateDto } from './dtos/message.update.dto';

@Controller('messages')
export class MessageController {
  constructor(private readonly service: MessageService) {}

  @Post()
  create(@Body() dto: MessageCreateDto) {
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
  update(@Param('id') id: string, @Body() dto: MessageUpdateDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
