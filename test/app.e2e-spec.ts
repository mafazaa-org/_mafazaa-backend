import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, Logger, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { User } from '../src/modules/user/entities/user.entity';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';

describe('AppController (e2e)', () => {
	let app: INestApplication<App>;
	let server: App;
	let connection;
	let userId;
	let chatId;
	let messageId;

	beforeAll(async () => {
		const moduleFixture: TestingModule = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		app = moduleFixture.createNestApplication();
		app.useGlobalPipes(
			new ValidationPipe({
				whitelist: true,
			}),
		);
		connection = app.get(getConnectionToken());
		const collections = connection.collections;
		for (const key of Object.keys(collections)) {
			collections[key].deleteMany({});
		}
		server = app.getHttpServer();
		await app.init();
	});

	describe('User Controller', () => {
		let user = {
			name: 'Ahmed',
			role: 'admin',
		};
		describe('POST /users', () => {
			it('Valid user', async () => {
				const res = await request(server)
					.post('/users')
					.send(user)
					.expect(201);
				expect(res.body.data.name).toEqual(user.name);
				userId = res.body.data._id;
			});
			it('Not valid role user', () => {
				return request(server)
					.post('/users')
					.send({ ...user, role: 'not valid' })
					.expect(400);
			});
		});
		describe('GET /users', () => {
			it('Get user by id', () => {
				return request(server)
					.get('/users/' + userId)
					.expect(200)
					.expect((res) => {
						expect(res.body.data._id).toEqual(userId);
					});
			});
			it('Get user by not existing id', () => {
				return request(server)
					.get('/users/' + userId.slice(0, -1) + 'a')
					.expect(404);
			});

			it('Get user by invalid id', () => {
				return request(server)
					.get('/users/' + 'jdsafhuewdasfle')
					.expect(400);
			});

			it('Get all users', () => {
				return request(server)
					.get('/users')
					.expect(200)
					.expect((res) => {
						expect(res.body.data).toHaveLength(1);
					});
			});
		});
		describe('PATCH /users/id', () => {
			it('update specific user', () => {
				return request(server)
					.patch('/users/' + userId)
					.expect(200)
					.send({ name: 'Mohamed' })
					.expect((res) => {
						expect(res.body.data.name).toEqual('Mohamed');
					});
			});
		});
	});
	describe('Chat Controller', () => {
		let chat;
		describe('POST /chats', () => {
			it('Valid fields', () => {
				chat = {
					userId: userId,
				};
				return request(server)
					.post('/chats')
					.send(chat)
					.expect(201)
					.expect((res) => {
						expect(res.body.data.userId).toEqual(chat.userId);
						chatId = res.body.data._id;
					});
			});
			it('Not valid userId field', () => {
				return request(server)
					.post('/chats')
					.send({ ...chat, userId: 'asdkjfeiwoafnd' })
					.expect(400);
			});
		});
		describe('GET /chats', () => {
			it('Get chat by id', () => {
				return request(server)
					.get('/chats/' + chatId)
					.expect(200)
					.expect((res) => {
						expect(res.body.data._id).toEqual(chatId);
						console.log(res.body.data)
					});
			});
			it('Get chat by not existing id', () => {
				return request(server)
					.get('/chats/' + chatId.slice(0, -1) + 'a')
					.expect(404);
			});

			it('Get chat by invalid id', () => {
				return request(server)
					.get('/chats/' + 'jdsafhuewdasfle')
					.expect(400);
			});

			it('Get all chats', () => {
				return request(server)
					.get('/chats')
					.expect(200)
					.expect((res) => {
						expect(res.body.data).toHaveLength(1);
					});
			});
		});
	});
	describe('Message Controller', () => {
		let message;
		describe('POST /messages', () => {
			it('Valid fields', () => {
				message = {
					chatId,
					sender: 'admin',
					text: 'Hello world',
				};
				return request(server)
					.post('/messages')
					.send(message)
					.expect(201)
					.expect((res) => {
						expect(res.body.data.chatId).toEqual(message.chatId);
						messageId = res.body.data._id;
					});
			});
			it('Not valid userId field', () => {
				return request(server)
					.post('/messages')
					.send({ ...message, chatId: 'asdkjfeiwoafnd' })
					.expect(400);
			});
		});
		describe('GET /messages', () => {
			it('Get messages by chat Id', () => {
				return request(server)
					.get(`/messages?chatId=${chatId}`)
					.expect(200)
					.expect((res) => {
						expect(res.body.data).toHaveLength(1);
					});
			});
		});
		describe('PATCH /messages/id', () => {
			it('update specific user', () => {
				return request(server)
					.patch('/messages/' + messageId)
					.expect(200)
					.send({ text: 'updated' })
					.expect((res) => {
						expect(res.body.data.text).toEqual('updated');
					});
			});
		});
		it('Get chat by id', () => {
				return request(server)
					.get('/chats/' + chatId)
					.expect(200)
					.expect((res) => {
						expect(res.body.data._id).toEqual(chatId);
						console.log(res.body.data)
					});
			});
	});

	describe('Delete Routes', () => {
		describe('DELETE /users/id', () => {
			it('delete specific user', () => {
				return request(server)
					.delete('/users/' + userId)
					.expect(200)
					.expect((res) => {
						expect(res.body.data._id).toEqual(userId);
					});
			});
		});
		describe('DELETE /chats/id', () => {
			it('delete specific chat', () => {
				return request(server)
					.delete('/chats/' + chatId)
					.expect(200)
					.expect((res) => {
						expect(res.body.data._id).toEqual(chatId);
					});
			});
		});
		describe('DELETE /messages/id', () => {
			it('delete specific message', () => {
				return request(server)
					.delete('/messages/' + messageId)
					.expect(200)
					.expect((res) => {
						expect(res.body.data._id).toEqual(messageId);
					});
			});
		});
	});
});
