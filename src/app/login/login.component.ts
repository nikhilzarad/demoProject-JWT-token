import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false],
  });

  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  // onSubmit() {
  //   if (this.loginForm.valid) {
  //     const { username, password } = this.loginForm.value;

  //     this.auth.login(username!, password!).subscribe({
  //       next: () => this.router.navigate(['/dashboard']),
  //       error: (err) => {
  //         this.errorMessage = err.message || 'Login failed. Please check credentials';
  //         setTimeout(() => this.errorMessage = '', 5000);
  //       }
  //     });
  //   }
  // }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const loginData = {
        username: this.loginForm.value.username,
        password: this.loginForm.value.password,
      };

      this.http
        .post<any>('https://dummyjson.com/auth/login', loginData)
        .subscribe({
          next: (response) => {
            console.log('Login response:', response);

            if (response && response.accessToken) {
              localStorage.setItem('accessToken', response.accessToken);

              this.router.navigate(['/Dashboard']);
            } else {
              this.errorMessage =
                'Login succeeded but no access token received.';
            }
          },
          error: (error) => {
            console.error('Login error:', error);
            this.errorMessage = 'Invalid username or password';
          },
        });
    }
  }
}
