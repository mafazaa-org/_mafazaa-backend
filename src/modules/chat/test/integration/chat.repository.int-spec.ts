import { Test } from '@nestjs/testing';
import { ChatModule } from '../../chat.module';
import { Model } from 'mongoose';
import { Chat } from '../../entities/chat.entity';
import {
	getConnectionToken,
	getModelToken,
	MongooseModule,
} from '@nestjs/mongoose';
import { AppModule } from '../../../../app.module';
import { User } from '../../../user/entities/user.entity';
import { Message } from '../../entities/message.entity';
import { ChatRepository } from '../../repositories/chat.repository';

describe('Chat repository integration test', () => {
	let chatModel: Model<Chat>;
	let userModel: Model<User>;
	let messageModel: Model<Message>;
	let chatRepository: ChatRepository;
	let user1, user2, chat1, chat2, message1, message2;
	beforeAll(async () => {
		const moduleRef = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		chatModel = moduleRef.get(getModelToken(Chat.name));
		userModel = moduleRef.get(getModelToken(User.name));
		messageModel = moduleRef.get(getModelToken(Message.name));
		await Promise.all([
			chatModel.deleteMany({}),
			userModel.deleteMany({}),
			messageModel.deleteMany({}),
		]);
		chatRepository = moduleRef.get(ChatRepository);
		[user1, user2] = [
			new userModel({
				name: 'mazen',
				role: 'client',
				isGuest: true,
			}),
			new userModel({
				name: 'ahmed',
				role: 'client',
				isGuest: true,
			}),
		];
		[chat1, chat2] = [
			new chatModel({
				userId: user1._id,
			}),
			new chatModel({
				userId: user2._id,
			}),
		];
		message1 = new messageModel({
			chatId: chat1._id,
			text: 'hello world',
			sender: 'client',
		});

		await userModel.bulkSave([user1, user2]);
		await chatModel.bulkSave([chat1, chat2]);
		await messageModel.bulkSave([message1]);
	});

	describe('findWhichHasMessages function test', () => {
		it('should return list contains the chat of user1 only', async () => {
			const result = await chatRepository.findWhichContainMessages();
			expect(result.length).toEqual(1);
			expect(result[0].userId).toEqual(user1._id);
			expect(result[0].unreadCount).toEqual(1);
		});
	});

	describe('findByUserId function test', () => {
		it('should return the chat of user2', async () => {
					message2 = new messageModel({
			chatId: chat2._id,
			text: 'hello world',
			sender: 'admin',
		});
			await messageModel.create(message2)
			const result = await chatRepository.findByUserId(user2._id.toString());
			expect(result._id).toEqual(chat2._id);
			expect(result.userId).toEqual(user2._id);
			expect(result.unreadCount).toEqual(1);
		});
	});
});
