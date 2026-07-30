import { Injectable, signal, computed } from '@angular/core';

export interface User {
  email: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'meesho_user';
  
  // Static Credentials for authentication
  private readonly STATIC_CREDENTIALS = [
    { email: 'user@meesho.com', password: 'password123', name: 'Meesho User' },
    { email: 'admin@gmail.com', password: 'password123', name: 'Admin User' },
    { email: 'sridhar@meesho.com', password: '123456', name: 'Sridhar' }
  ];

  // User Signal
  private currentUserSignal = signal<User | null>(this.loadUser());
  
  currentUser = this.currentUserSignal.asReadonly();
  isLoggedIn = computed(() => !!this.currentUserSignal());

  private loadUser(): User | null {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Error loading user state from localStorage:', e);
      return null;
    }
  }

  login(email: string, password: string): { success: boolean; message?: string; user?: User } {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      return { success: false, message: 'Please enter both email and password.' };
    }

    const matchedUser = this.STATIC_CREDENTIALS.find(
      cred => cred.email.toLowerCase() === trimmedEmail && cred.password === trimmedPassword
    );

    if (matchedUser) {
      const user: User = { email: matchedUser.email, name: matchedUser.name };
      this.currentUserSignal.set(user);
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      } catch (e) {
        console.error('Error saving user to localStorage:', e);
      }
      return { success: true, user };
    } else {
      return { 
        success: false, 
        message: 'Invalid email or password. Use static login user@meesho.com / password123' 
      };
    }
  }

  logout(): void {
    this.currentUserSignal.set(null);
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch (e) {
      console.error('Error removing user from localStorage:', e);
    }
  }

  getStaticCredentials() {
    return this.STATIC_CREDENTIALS;
  }
}
