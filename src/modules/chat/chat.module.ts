import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatController } from './chat.controller';
import { ChatService } from './services/chat.service';
import { ChatRepository } from './repositories/chat.repository';
import { Chat, ChatSchema } from './entities/chat.entity';
import { Message, MessageSchema } from './entities/message.entity';
import { MessageController } from './message.controller';
import { MessageRepository } from './repositories/message.repository';
import { MessageService } from './services/message.service';
import { AuthModule } from '../auth/auth.module';
import { RoleGuard } from '../auth/guards/role.guard';
import { JwtGuard } from '../auth/guards/jwt.guard';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: Chat.name, schema: ChatSchema },
			{ name: Message.name, schema: MessageSchema },
		]),
		AuthModule,
	],
	controllers: [ChatController, MessageController],
	providers: [
		ChatService,
		ChatRepository,
		MessageRepository,
		MessageService,
	],
	exports: [ChatService, MessageService],
})
export class ChatModule {}
