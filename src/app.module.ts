import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/user/user.module';

import { ChatModule } from './modules/chat/chat.module';
import { AuthModule } from './modules/auth/auth.module';
@Module({
	imports: [
		ConfigModule.forRoot(),
		MongooseModule.forRoot(process.env.db_url || ''),
		UserModule,
		ChatModule,
		AuthModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
