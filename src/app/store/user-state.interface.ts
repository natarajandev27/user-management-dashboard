import { User } from "../core/services/user.interface";

export interface UserState {
    users: User[],
    loading: boolean,
    error: string | null
}