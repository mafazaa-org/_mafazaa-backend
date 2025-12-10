import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, Logger, ValidationPipe } from '@nestjs/common';
import supertest, * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { User } from '../src/modules/user/entities/user.entity';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { UserRepository } from '../src/modules/user/repositories/user.repository';
import { hash } from 'bcrypt';

describe('AppController (e2e)', () => {
	let app: INestApplication<App>;
	let server: App;
	let connection;
	let userId;
	let chatId;
	let messageId;
	let adminToken;
	let guestToken;
	let admin;
	let adminId;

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
		// create admin
		admin = {
			name: 'ahmed',
			password: 'ahmedahmed',
			role: 'admin',
		};
		({ _id: adminId } = await app
			.get(UserRepository)
			.create({ ...admin, password: await hash(admin.password, 10) }));
		adminId = adminId.toString();

		// generate admin token
		console.log(adminId);
		adminToken = await app.get(JwtService).sign({
			sub: adminId,
			role: 'admin',
		});

		server = app.getHttpServer();
		await app.init();
	});

	describe('User signup as guest', () => {
		it('should return token when signup as guest', () => {
			return request(server)
				.post('/auth/signup?by=guest')
				.expect((res) => {
					expect(res.body.data.token).not.toBeUndefined();
					guestToken = res.body.data.token;
					userId = res.body.data._id;
				});
		});
	});
	describe('Auth Module', () => {
		describe('Chat Module', () => {
			it('should throw forbidden when access chats with user token', () => {
				return request(server)
					.get('/chats')
					.auth(guestToken, { type: 'bearer' })
					.expect(403);
			});
			it('should throw forbidden when access chats with user token', () => {
				return request(server)
					.get('/chats')
					.auth(guestToken, { type: 'bearer' })
					.expect(403);
			});
			it('should throw unauthorized when access user chat without user token', () => {
				return request(server).get('/chats/me').expect(401);
			});
			it('should throw forbidden when access user chat with admin token', () => {
				return request(server)
					.get('/chats/me')
					.auth(adminToken, { type: 'bearer' })
					.expect(403);
			});
		});
		describe('User Module', () => {
			it('should throw forbidden when access all users with user token', () => {
				return request(server)
					.get('/users')
					.auth(guestToken, { type: 'bearer' })
					.expect(403);
			});
			it('should throw forbidden when access all users with user token', () => {
				return request(server)
					.get('/users')
					.auth(guestToken, { type: 'bearer' })
					.expect(403);
			});
			it('should throw unauthorized when access user without user token', () => {
				return request(server).get('/users/any-id').expect(401);
			});
			it('should return user when user access own data with user token', () => {
				return request(server)
					.get(`/users/${userId}`)
					.auth(guestToken, { type: 'bearer' })
					.expect(200);
			});
		});
		describe('Auth Conroller', () => {
			describe('Admin login', () => {
				it('should login when send correct admin credentials', () => {
					return request(server)
						.post('/auth/login')
						.send(admin)
						.expect(201)
						.expect((res) => {
							expect(res.body.data.token).not.toBeUndefined();
							expect(res.body.data.name).toEqual(admin.name);
						});
				});
				it('should throw bad request when send wrong admin name', () => {
					return request(server)
						.post('/auth/login')
						.send({ ...admin, name: 'thisiswrongname' })
						.expect(400);
				});
				it('should throw bad request when send wrong admin password', () => {
					return request(server)
						.post('/auth/login')
						.send({ ...admin, password: 'thisiswrongpassword' })
						.expect(400);
				});
			});
			describe('/auth/me route', () => {
				it('should return admin profile when send Jwt token in authorization header', () => {
					return request(server)
						.get('/auth/me')
						.auth(adminToken, { type: 'bearer' })
						.expect(200)
						.expect((res) => {
							expect(res.body.data._id).toEqual(adminId);
							expect(res.body.data.password).toBeUndefined();
						});
				});
				it('should return guest profile when send Jwt token in authorization header', () => {
					return request(server)
						.get('/auth/me')
						.auth(guestToken, { type: 'bearer' })
						.expect(200)
						.expect((res) => {
							expect(res.body.data._id).toEqual(userId);
							expect(res.body.data.password).toBeUndefined();
						});
				});
				it('should throw unauthorized when not send Jwt token in authorization header', () => {
					return request(server).get('/auth/me').expect(401);
				});
			});
		});
	});
	describe('User fetch his chat', () => {
		it('should return chat summary when fetch own chat', () => {
			return request(server)
				.get('/chats/me')
				.auth(guestToken, { type: 'bearer' })
				.expect((res) => {
					expect(res.body.data._id).not.toBeUndefined();
					expect(res.body.data.unreadCount).toEqual(0);
					chatId = res.body.data._id;
				});
		});
	});
	describe('Chat Module / Admin', () => {
		describe('Active chats', () => {
			it('should return empty list when get active chats', () => {
				return request(server)
					.get('/chats')
					.auth(adminToken, { type: 'bearer' })
					.expect((res) => {
						expect(res.body.success).toBeTruthy;
						expect(res.body.data).toHaveLength(0);
					});
			});
			it('should return list contains one chat when get active chats', async () => {
				await request(server)
					.post('/messages')
					.auth(guestToken, { type: 'bearer' })
					.send({
						sender: 'client',
						text: 'hello I am client',
						chatId,
					});
				return request(server)
					.get('/chats')
					.auth(adminToken, { type: 'bearer' })
					.expect((res) => {
						expect(res.body.success).toBeTruthy;
						expect(res.body.data).toHaveLength(1);
					});
			});
		});
		describe('Chats summary', () => {
			it('should unreadCount equal 1 when client send message', () => {
				return request(server)
					.get('/chats')
					.auth(adminToken, { type: 'bearer' })
					.expect((res) => {
						expect(res.body.success).toBeTruthy();
						expect(res.body.data).toHaveLength(1);
						expect(res.body.data[0].unreadCount).toEqual(1);
					});
			});
			it('should unreadCount equal 0 when admin read messages', async () => {
				await request(server)
					.get(`/messages?chatId=${chatId}`)
					.auth(adminToken, { type: 'bearer' });
				return await request(server)
					.get('/chats')
					.auth(adminToken, { type: 'bearer' })
					.expect((res) => {
						expect(res.body.success).toBeTruthy();
						expect(res.body.data).toHaveLength(1);
						expect(res.body.data[0].unreadCount).toEqual(0);
					});
			});
		});
	});
	describe('Chat Module / User', () => {
		describe('Chats summary', () => {
			it('should unreadCount equal 1 when admin send message', async () => {
				await request(server)
					.post('/messages')
					.auth(adminToken, { type: 'bearer' })
					.send({
						sender: 'admin',
						text: 'hello I am admin',
						chatId,
					});
				return await request(server)
					.get('/chats/me')
					.auth(guestToken, { type: 'bearer' })
					.expect((res) => {
						expect(res.body.success).toBeTruthy();
						expect(res.body.data).not.toBeUndefined();
						expect(res.body.data.unreadCount).toEqual(1);
					});
			});
			it('should unreadCount equal 0 when user read messages', async () => {
				await request(server)
					.get(`/messages/me`)
					.auth(guestToken, { type: 'bearer' });
				return request(server)
					.get('/chats/me')
					.auth(guestToken, { type: 'bearer' })
					.expect((res) => {
						expect(res.body.success).toBeTruthy();
						expect(res.body.data).not.toBeUndefined();
						expect(res.body.data.unreadCount).toEqual(0);
					});
			});
		});
	});
});
