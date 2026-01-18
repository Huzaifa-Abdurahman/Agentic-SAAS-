import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User, UserService } from '../service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  // Bind this object to your HTML inputs using [(ngModel)]
  user: User = { username: '', email: '', password: '' };
  isLoading = false;
  errorMessage = '';

  constructor(private userService: UserService, private router: Router) {}

  onRegister() {
    this.isLoading = true;

    this.userService.createUser(this.user).subscribe({
      next: (res) => {
        // 1. Show the success popup
        alert('Protocol Accepted: Neural pattern registered successfully!');

        // 2. Save username for the Navbar
        localStorage.setItem('username', this.user.username);

        this.isLoading = false;

        // 3. Navigate to home
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.isLoading = false;
        // Show error popup if something goes wrong
        alert('Access Denied: Registration failed. Check your connection.');
        console.error(err);
      },
    });
  }
}
