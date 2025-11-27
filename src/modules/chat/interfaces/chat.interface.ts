import { Types } from "mongoose";

export interface IChatWithUnreadCount {
    _id: Types.ObjectId,
    userId: Types.ObjectId,
    unreadCount: number
}

export interface IChat {
    _id: string,
    userId: string,
}