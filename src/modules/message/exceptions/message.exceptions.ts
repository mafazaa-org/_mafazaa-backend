import { NotFoundException, BadRequestException } from '@nestjs/common';

export class MessageNotFoundException extends NotFoundException {
  constructor(id: string) {
    super(`Message with ID "${id}" not found.`);
  }
}

export class MessageBadRequestException extends BadRequestException {
  constructor(message: string) {
    super(message);
  }
}
