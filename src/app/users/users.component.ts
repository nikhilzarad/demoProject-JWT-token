import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchTerm: string = '';

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.auth.getUsers().subscribe((res) => {
      this.users = res.users;
      this.filteredUsers = this.users;
    });
  }

  filterUsers() {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredUsers = this.users.filter((user) =>
      (user.firstName + ' ' + user.lastName).toLowerCase().includes(term)
    );
  }
}
