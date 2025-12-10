import { UsersRoles } from "src/common"

export interface IUser {
    name: string
    role: 'admin' | 'client'
    isGuest: boolean
    password?: string
}

export interface IUserFromToken {
    sub: string,
    role: UsersRoles
}
