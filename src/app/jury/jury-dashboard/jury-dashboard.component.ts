import { Component } from '@angular/core';

@Component({
  selector: 'app-jury-dashboard',
  template: `
    <div class="jury-dashboard">
      <h1>Panel de Jurado</h1>
      <p>Bienvenido al sistema de evaluación de eventos UTM</p>
      <p-card header="Evaluaciones Pendientes">
        <p>Aquí aparecerán las evaluaciones pendientes...</p>
      </p-card>
    </div>
  `
})
export class JuryDashboardComponent { }