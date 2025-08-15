import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  user: any = null;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const token = this.auth.getToken();
    if (token) {
      const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
      this.http.get('https://dummyjson.com/auth/me', { headers }).subscribe({
        next: (res) => {
          this.user = res;
        },
        error: () => {
          this.errorMessage = 'Failed to load profile.';
        },
      });
    }
  }
}
