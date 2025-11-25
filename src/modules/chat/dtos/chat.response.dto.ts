import { ApiProperty } from "@nestjs/swagger";
import { Chat } from "../entities/chat.entity";

export class ChatResponseDto extends Chat {
    @ApiProperty({
        type: 'number',
        description: 'the unread messages count for admin'
    })
    unreadCount: number
}