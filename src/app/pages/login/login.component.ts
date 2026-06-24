import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      if (
        (username === 'admin' && password === '123456') ||
        (username === 'user' && password === '123456')
      ) {
        localStorage.setItem('token', 'fake-token-123');
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Invalid username and password';
      }
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
