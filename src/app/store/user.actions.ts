import { User } from './../core/services/user.interface';
import { createAction, props } from "@ngrx/store";

export const loadUsers = createAction('[User] load users');
export const loadUsersSuccess = createAction( 
    '[User] load users success',
    props<{ users: User[] }>()
);
export const loadUsersFailure = createAction(
    '[User] load users failure',
    props<{ error: string }>()
);