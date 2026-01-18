import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  credentials = { username: '', password: '' };
  errorMessage = '';

  constructor(private userService: UserService, private router: Router) {}

  onLogin() {
    // 1. Get all users from C# [HttpGet]
    this.userService.getUsers().subscribe({
      next: (users) => {
        // 2. Client-side check (For demo only - unsafe for production)
        const validUser = users.find(
          (u) =>
            u.username === this.credentials.username && u.password === this.credentials.password
        );

        if (validUser) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = 'Invalid Credentials. Access Denied.';
        }
      },
      error: (err) => (this.errorMessage = 'Cannot reach Neural Net (API Offline)'),
    });
  }
}
