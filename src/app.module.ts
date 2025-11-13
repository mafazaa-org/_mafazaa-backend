import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/user/user.module';

import { ChatModule } from './modules/chat/chat.module';
@Module({
	imports: [
		ConfigModule.forRoot(),
		MongooseModule.forRoot(process.env.db_url || ''),
		UserModule,
		ChatModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
