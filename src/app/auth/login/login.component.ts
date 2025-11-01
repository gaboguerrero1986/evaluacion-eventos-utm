import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  selectedRole: string | null = null;
  loginForm: FormGroup;
  isRegistered = true;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private messageService: MessageService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      juryCode: ['']
    });
  }

  selectRole(role: string) {
    this.selectedRole = role;
    if (role === 'jury') {
      this.loginForm.get('juryCode')?.setValidators([Validators.required]);
    } else {
      this.loginForm.get('juryCode')?.clearValidators();
    }
    this.loginForm.get('juryCode')?.updateValueAndValidity();
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const credentials = this.loginForm.value;
      
      // Simulación de login - reemplazar con servicio real
      switch (this.selectedRole) {
        case 'admin':
          this.simulateAdminLogin(credentials);
          break;
        case 'jury':
          this.simulateJuryLogin(credentials);
          break;
        case 'student':
          this.simulateStudentLogin(credentials);
          break;
      }
    }
  }

  private simulateAdminLogin(credentials: any) {
    // Simulación - reemplazar con servicio real
    if (credentials.email === 'admin@utm.edu.ec' && credentials.password === 'admin123') {
      localStorage.setItem('currentUser', JSON.stringify({
        id: '1',
        email: credentials.email,
        name: 'Administrador',
        role: 'admin',
        firstName: 'Admin',
        lastName: 'UTM',
        isActive: true
      }));
      localStorage.setItem('authToken', 'fake-token-admin');
      this.router.navigate(['/admin']);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Login exitoso como Administrador'
      });
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Credenciales incorrectas'
      });
    }
  }

  private simulateJuryLogin(credentials: any) {
    // Simulación - reemplazar con servicio real
    if (credentials.email === 'jurado@utm.edu.ec' && credentials.password === 'jurado123' && credentials.juryCode === 'JURY2024') {
      localStorage.setItem('currentUser', JSON.stringify({
        id: '2',
        email: credentials.email,
        name: 'Jurado Evaluador',
        role: 'jury',
        firstName: 'Jurado',
        lastName: 'UTM',
        isActive: true
      }));
      localStorage.setItem('authToken', 'fake-token-jury');
      this.router.navigate(['/jury']);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Login exitoso como Jurado'
      });
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Credenciales o código de jurado incorrectos'
      });
    }
  }

  private simulateStudentLogin(credentials: any) {
    // Simulación - reemplazar con servicio real
    if (credentials.email === 'estudiante@utm.edu.ec' && credentials.password === 'estudiante123') {
      localStorage.setItem('currentUser', JSON.stringify({
        id: '3',
        email: credentials.email,
        name: 'Estudiante UTM',
        role: 'student',
        firstName: 'Estudiante',
        lastName: 'UTM',
        isActive: true
      }));
      localStorage.setItem('authToken', 'fake-token-student');
      this.router.navigate(['/student']);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Login exitoso como Estudiante'
      });
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Credenciales incorrectas'
      });
    }
  }
}