import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'evaluacion-eventos-utm';
  showHeader = true;
  showFooter = true;
  isAuthenticated = false;
  loading = false;

  logout() {
    // Lógica para cerrar sesión
    this.isAuthenticated = false;
  }
}