import { createReducer, on } from "@ngrx/store";
import { UserState } from "./user-state.interface";
import { loadUsers, loadUsersFailure, loadUsersSuccess } from "./user.actions";

export const initialState: UserState = {
    users: [],
    loading: false,
    error: null
}

export const userReducer = createReducer (
    initialState,

    on(loadUsers, state => ({
        ...state,
        loading: true,
        error: null
    })),

    on(loadUsersSuccess, (state, { users } ) => ({
        ...state,
        users: users,
        loading: false
    })),

    on(loadUsersFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error: error
    }))
)