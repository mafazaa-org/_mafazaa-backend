import { IsMongoId, IsString } from "class-validator";

export class ChatCreateDto {
	@IsMongoId()
	userId: string;
}
