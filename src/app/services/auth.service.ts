import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'jury' | 'student';
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  login(credentials: any): Observable<any> {
    // Simulación - reemplazar con servicio real
    return new Observable(observer => {
      setTimeout(() => {
        let user: User;
        
        if (credentials.email === 'admin@utm.edu.ec' && credentials.password === 'admin123') {
          user = {
            id: '1',
            email: credentials.email,
            name: 'Administrador UTM',
            role: 'admin',
            isActive: true
          };
        } else if (credentials.email === 'jurado@utm.edu.ec' && credentials.password === 'jurado123') {
          user = {
            id: '2',
            email: credentials.email,
            name: 'Jurado UTM',
            role: 'jury',
            isActive: true
          };
        } else if (credentials.email === 'estudiante@utm.edu.ec' && credentials.password === 'estudiante123') {
          user = {
            id: '3',
            email: credentials.email,
            name: 'Estudiante UTM',
            role: 'student',
            isActive: true
          };
        } else {
          observer.error('Credenciales incorrectas');
          return;
        }

        this.setUserSession(user, 'fake-token');
        observer.next({ user, token: 'fake-token' });
        observer.complete();
      }, 1000);
    });
  }

  private setUserSession(user: User, token: string) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('authToken', token);
    this.currentUserSubject.next(user);
  }

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user ? user.role === role : false;
  }
}