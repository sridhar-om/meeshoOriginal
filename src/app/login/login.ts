import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  public authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  showPassword = false;

  errorMessage = '';
  successMessage = '';
  isLoading = false;

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in both Email and Password fields.';
      return;
    }

    this.isLoading = true;

    // Simulate network delay for smooth UX
    setTimeout(() => {
      this.isLoading = false;
      const result = this.authService.login(this.email, this.password);

      if (result.success) {
        this.successMessage = `Welcome back, ${result.user?.name}! Redirecting...`;
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1200);
      } else {
        this.errorMessage = result.message || 'Invalid email or password.';
      }
    }, 400);
  }

  fillStaticCredentials(email: string, pass: string): void {
    this.email = email;
    this.password = pass;
    this.errorMessage = '';
  }
}
