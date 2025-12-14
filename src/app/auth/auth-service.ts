import { Injectable } from '@angular/core';
import { LoginResponse } from './login-response';
import { LoginRequest } from './login-request';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private token = 'auth_token';
  constructor(private http: HttpClient) {}

  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(environment.apiUrl + 'api/admin/', loginRequest).pipe(
      tap((response) => {
        if (response.success) {
          localStorage.setItem(this.token, response.token);
        }
      })
    );
  }
  logout() {
    localStorage.removeItem(this.token);
  }
  isLoggedIn(): boolean {
    return localStorage.getItem(this.token) !== null;
  }
}
