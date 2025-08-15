import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { Router, NavigationEnd, Event } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  showNavbar = true;
  pageTitle = 'My App';

  constructor(public auth: AuthService, private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.updateTitle(event.urlAfterRedirects);
      }
    });
  }

  ngOnInit() {
    this.updateNavbar(this.router.url);
    this.router.events
      .pipe(filter((event: Event) => event instanceof NavigationEnd))
      .subscribe((event: Event) => {
        if (event instanceof NavigationEnd) {
          this.updateNavbar(event.urlAfterRedirects);
        }
      });
  }

  updateNavbar(url: string) {
    const route = url.split('/')[1];
    this.showNavbar = route !== 'login';
  }

  // logout() {
  //   this.auth.logout();
  //   this.router.navigate(['/login']);
  // }

  updateTitle(url: string) {
    if (url.includes('/dashboard')) {
      this.pageTitle = 'Dashboard';
    } else if (url.includes('/users')) {
      this.pageTitle = 'Users';
    } else if (url.includes('/products')) {
      this.pageTitle = 'Products';
    } else {
      this.pageTitle = '';
    }
  }
  confirmLogout(): void {
    const modalElement = document.getElementById('logoutModal');
    const modalInstance = Modal.getInstance(modalElement!);
    modalInstance?.hide();

    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
