import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../environment/environment';

export interface User {
  email: string;
  name: string;
  id?: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/MUsers`;
  private readonly STORAGE_KEY = 'meesho_user';
  
  // Credentials for static/offline authentication
  private readonly STATIC_CREDENTIALS = [
    { email: 'sridhar@gmail.com', password: 'Password123', name: 'Sridhar' },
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

  loginApi(email: string, password: string): Observable<{ success: boolean; message?: string; user?: User }> {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      return of({ success: false, message: 'Please enter both email and password.' });
    }

    // 1. Check static credentials for instant match
    const matchedStatic = this.STATIC_CREDENTIALS.find(
      cred => cred.email.toLowerCase() === trimmedEmail && cred.password === trimmedPassword
    );

    if (matchedStatic) {
      const user: User = { email: matchedStatic.email, name: matchedStatic.name, id: 1 };
      this.setUser(user);
      return of({ success: true, user });
    }

    // 2. Fallback to POST /api/MUsers/Login
    const payload = { email: trimmedEmail, password: trimmedPassword };
    return this.http.post<any>(`${this.api}/Login`, payload).pipe(
      map(res => {
        if (res && (res.success || res.userId || res.id || res.email)) {
          const user: User = {
            email: res.email ?? trimmedEmail,
            name: res.name ?? res.userName ?? res.email ?? 'User',
            id: res.userId ?? res.id ?? res.Id
          };
          this.setUser(user);
          return { success: true, user };
        }
        return { success: false, message: res?.message || 'Invalid email or password.' };
      }),
      catchError(() => {
        return of({ success: false, message: 'Invalid email or password.' });
      })
    );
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
      const user: User = { email: matchedUser.email, name: matchedUser.name, id: 1 };
      this.setUser(user);
      return { success: true, user };
    } else {
      return { 
        success: false, 
        message: 'Invalid email or password.' 
      };
    }
  }

  private setUser(user: User): void {
    this.currentUserSignal.set(user);
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Error saving user to localStorage:', e);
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
