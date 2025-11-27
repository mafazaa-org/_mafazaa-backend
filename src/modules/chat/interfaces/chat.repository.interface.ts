import { ChatCreateDto } from '../dtos/chat.create.dto';
import { IChat, IChatWithUnreadCount } from './chat.interface';

export interface IChatRepository {
	create(dto: ChatCreateDto): Promise<IChat>;
	/**
	 * find active chats (the chats that contain messages only)
	 * summeries (id, userId, unreadCount(relative to admin))
	 */
	findActiveChatsSummariesForAdmin(): Promise<IChatWithUnreadCount[]>;
	/**
	 * @param userId
	 * find the summary of user's chat with unreadCount relative to user
	 */
	findChatSummaryForUser(userId: string): Promise<IChatWithUnreadCount>;
	findOne(filter: Partial<IChat>): Promise<IChat>;
}
