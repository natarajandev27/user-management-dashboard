import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "./user-state.interface";

export const selectUserState = createFeatureSelector<UserState>('users');

export const selectUsers = createSelector(
    selectUserState,
    state => state.users
);

export const selectLoading = createSelector(
    selectUserState,
    state => state.loading
);

export const selectError = createSelector(
    selectUserState,
    state => state.error
)