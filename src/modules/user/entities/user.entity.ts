import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, ObjectId } from 'mongoose';
import { UsersRoles } from '../../../common';

@Schema()
export class User extends Document {
	@Prop({ required: true, type: 'string' })
	name: string;

	@Prop({ required: true })
	role: UsersRoles;

	@Prop({ default: false })
	isGuest: boolean;

	@Prop({required: false})
	password: string
}

export const UserSchema = SchemaFactory.createForClass(User);
