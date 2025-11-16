export interface IUser {
    name: string
    role: 'admin' | 'client'
    isGuest: boolean
}
