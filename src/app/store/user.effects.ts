import { catchError, map, of, switchMap } from 'rxjs';
import { UserService } from './../core/services/user.service';
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Injectable } from '@angular/core';
import { loadUsers, loadUsersFailure, loadUsersSuccess } from './user.actions';

@Injectable()
export class UserEffects {
    loadUsers$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadUsers),
            switchMap(() => 
                this.userService.getUsers().pipe(                    
                    map(users => loadUsersSuccess({ users }) ),                            
                    catchError((err) => of(loadUsersFailure({ error: err.message }))),
                )
            )
        )
    )

    constructor(
        private actions$: Actions,
        private userService: UserService
    ){}
}