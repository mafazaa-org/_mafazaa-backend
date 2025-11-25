import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import { Message } from './message.entity';
import { User } from '../../user/entities/user.entity';
import { ApiProperty, ApiSchema } from '@nestjs/swagger';

@Schema()
export class Chat extends Document {
	@ApiProperty({
		type: String,
		title: 'the user id that chat belongs to',
		example: '6880cb2028594a019774f7c3'
	})
	@Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: false })
	userId: mongoose.Schema.Types.ObjectId;

	@ApiProperty({
		type: Date,
	})
	@Prop({ default: Date.now })
	createdAt: Date;

	@ApiProperty({
		type: Date,
	})
	@Prop({ default: Date.now })
	updatedAt: Date;
}

export const ChatSchema = SchemaFactory.createForClass(Chat);
