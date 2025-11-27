import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { MessageSenderEnum } from '../../../common';

@Schema()
export class Message extends Document {
	@ApiProperty({
		type: String,
		description: 'the chat id that message belongs to',
		example: '6880cb2028594a019774f7c3',
	})
	@Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Chat', required: true })
	chatId: MongooseSchema.Types.ObjectId;

	@ApiProperty({
		type: String,
		description: 'text of the message',
		example: 'Hello world',
	})
	@Prop({ required: true })
	text: string;

	@ApiProperty({
		type: String,
		enum: MessageSenderEnum,
		description: 'The sender of the message, admin or client',
		example: 'admin',
	})
	@Prop({ required: true })
	sender: string;

	@ApiProperty({
		type: Boolean,
		description: 'Is the message edited',
		example: true,
	})
	@Prop({ default: false })
	isEdited: boolean;

	@ApiProperty({
		type: String,
		enum: MessageSenderEnum,
		description: 'Is the message read or not',
		example: false,
	})
	@Prop({ default: false })
	isRead: boolean;

	@ApiProperty({
		type: String,
		description: 'the time when the message sent',
	})
	@Prop({ default: Date.now })
	createdAt: Date;

	@ApiProperty({
		type: String,
		description: 'the time when the message updated',
	})
	@Prop({ default: Date.now })
	updatedAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
