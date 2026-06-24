import { Component, OnInit } from '@angular/core';
import {
  debounceTime,
  distinctUntilChanged,
  map,
  Observable,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { User } from '../../core/services/user.interface';
import { AsyncPipe } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadUsers } from '../../store/user.actions';
import {
  selectError,
  selectLoading,
  selectUsers,
} from '../../store/user.selectors';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    AvatarModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  results$: Observable<User[]> = of([]);
  searchControl = new FormControl('');
  isLoading$ = this.store.select(selectLoading);
  errorMessage$ = this.store.select(selectError);
  visible: boolean = false;
  userForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern('[6-9]\\d{9}')]]
  });

  constructor(
    private store: Store,
    private fb: FormBuilder,
  ) {}

  ngOnInit() {
    this.store.dispatch(loadUsers());
    this.results$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(400),
      distinctUntilChanged(),
      switchMap((query) =>
        this.store
          .select(selectUsers)
          .pipe(
            map((users) =>
              users.filter((user) =>
                user.name.toLowerCase().includes((query ?? '').toLowerCase()),
              ),
            ),
          ),
      ),
    );
  }

  openDialog() {
    this.visible = true;
  }

  onCancel() {
    this.visible = false;
    this.userForm.reset();
  }

  onSubmit() {
    if(this.userForm.valid) {      
      this.visible = false;
      this.userForm.reset();
    } else {
    this.userForm.markAllAsTouched();
  }
  }

}
