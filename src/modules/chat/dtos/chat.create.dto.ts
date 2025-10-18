import { IsMongoId, IsNotEmpty } from 'class-validator';

export class CreateChatDto {
  @IsMongoId()
  @IsNotEmpty()
  userId: string;
}
