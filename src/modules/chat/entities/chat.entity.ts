import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Message } from './message.entity';
import { User } from '../../user/entities/user.entity';

@Schema()
export class Chat extends Document {
	@Prop({type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: false
	} )
	userId : mongoose.Schema.Types.ObjectId;

	@Prop({ default: Date.now })
	createdAt: Date;

	@Prop({ default: Date.now })
	updatedAt: Date;
}

export const ChatSchema = SchemaFactory.createForClass(Chat);
