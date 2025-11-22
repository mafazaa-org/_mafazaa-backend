import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema()
export class Message extends Document {
	@Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Chat', required: true })
	chatId: MongooseSchema.Types.ObjectId;

	@Prop({ required: true })
	text: string;

	@Prop({ required: true })
	sender: string;

	@Prop({ default: false })
	isEdited: boolean;

	@Prop({ default: false })
	isRead: boolean;

	@Prop({ default: Date.now })
	createdAt: Date;

	@Prop({ default: Date.now })
	updatedAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
