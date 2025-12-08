import { UsersRoles } from "src/common"

export interface IUser {
    name: string
    role: 'admin' | 'client'
    isGuest: boolean
}

export interface IUserFromToken {
    sub: string,
    role: UsersRoles
}
