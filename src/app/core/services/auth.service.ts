import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'accessToken';
  private apiUrl = 'https://dummyjson.com';

  isAuthenticated$ = new BehaviorSubject<boolean>(
    !!localStorage.getItem(this.tokenKey)
  );

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http
      .post<any>(`${this.apiUrl}/auth/login`, {
        username,
        password,
      })
      .pipe(
        tap((res) => {
          localStorage.setItem(this.tokenKey, res.token);
          this.isAuthenticated$.next(true);
        })
      );
  }

  getProfile() {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`,
    });
    return this.http.get<any>(`${this.apiUrl}/auth/me`, { headers });
  }

  getUsers() {
    return this.http.get<any>(`${this.apiUrl}/users`);
  }

  getProducts() {
    return this.http.get<any>(`${this.apiUrl}/products`);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.isAuthenticated$.next(false);
  }
}
