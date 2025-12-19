import { Injectable } from '@angular/core';
import { LoginResponse } from './login-response';
import { LoginRequest } from './login-request';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {


  private token = 'auth_token';
  private _authStatus = new BehaviorSubject<boolean>(this.getToken() !== null);
  public authStatus = this._authStatus.asObservable();


  constructor(private http: HttpClient) {}

  init() {
    if (this.isLoggedIn()) {
      this._authStatus.next(true);
    }
  }

  setAuthStatus(isLoggedIn: boolean) {
    this._authStatus.next(isLoggedIn);
  }

  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(environment.apiUrl + 'api/admin/', loginRequest)

      .pipe(tap((response) => {

          if (response.success) {
            localStorage.setItem(this.token, response.token);
            this.setAuthStatus(true);
          }
        }))
  }

  getToken(): string | null {
    return localStorage.getItem(this.token);
  }

  
  logout() {
    localStorage.removeItem(this.token);
    this.setAuthStatus(false);
  }
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

}
