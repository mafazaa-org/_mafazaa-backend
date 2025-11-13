import { NotFoundException, BadRequestException } from '@nestjs/common';

export class UserNotFoundException extends NotFoundException {
  constructor(id: string) {
    super(`User with ID "${id}" not found.`);
  }
}

export class UserBadRequestException extends BadRequestException {
  constructor(message: string) {
    super(message);
  }
}
