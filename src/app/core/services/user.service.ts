import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { User } from './user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http
      .get<User[]>('https://jsonplaceholder.typicode.com/users')
      .pipe(
        catchError((err) => {          
          return of([]);
        }),
      );
  }

  addUsers(user: User): Observable<User> {
    return this.http.post<User>(
      'https://jsonplaceholder.typicode.com/users',
      user,
    );
  }
}
