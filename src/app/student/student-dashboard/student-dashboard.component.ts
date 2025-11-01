import { Component } from '@angular/core';

@Component({
  selector: 'app-student-dashboard',
  template: `
    <div class="student-dashboard">
      <h1>Panel de Estudiante</h1>
      <p>Bienvenido al sistema de evaluación de eventos UTM</p>
      <p-card header="Eventos Disponibles">
        <p>Aquí aparecerán los eventos disponibles para evaluación...</p>
      </p-card>
    </div>
  `
})
export class StudentDashboardComponent { }