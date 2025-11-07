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

export class MessageNotFoundException extends NotFoundException {
	constructor(id: string) {
		super(`Message with ID "${id}" not found.`);
	}
}
