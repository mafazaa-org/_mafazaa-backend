import { NotFoundException, BadRequestException } from '@nestjs/common';

export class ChatNotFoundException extends NotFoundException {
  constructor(id: string) {
    super(`Chat with ID "${id}" not found.`);
  }
}

export class ChatBadRequestException extends BadRequestException {
  constructor(message: string) {
    super(message);
  }
}
