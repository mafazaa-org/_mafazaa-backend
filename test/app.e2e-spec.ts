import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { User } from '../src/modules/user/entities/user.entity';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let server: App;
  let connection;
  let _id;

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
      it('Valid user', () => {
        return request(server)
          .post('/users')
          .send(user)
          .expect(201)
          .expect((res) => {
            expect(res.body.data.name).toEqual(user.name);
            _id = res.body.data._id;
          });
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
          .get('/users/' + _id)
          .expect(200)
          .expect((res) => {
            expect(res.body.data._id).toEqual(_id);
          });
      });
      it('Get user by not existing id', () => {
        return request(server)
          .get('/users/' + _id.slice(0, -1) + 'a')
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
          .patch('/users/' + _id)
          .expect(200)
          .send({ name: 'Mohamed' })
          .expect((res) => {
            expect(res.body.data.name).toEqual('Mohamed');
          });
      });
    });
    describe('DELETE /users/id', () => {
      it('delete specific user', () => {
        return request(server)
          .delete('/users/' + _id)
          .expect(200)
          .expect((res) => {
            expect(res.body.data._id).toEqual(_id);
          });
      });
    });
  });
});
