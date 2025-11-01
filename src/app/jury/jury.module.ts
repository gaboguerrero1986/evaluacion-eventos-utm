import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { JuryRoutingModule } from './jury-routing.module';
import { JuryDashboardComponent } from './jury-dashboard/jury-dashboard.component';
import { JuryEvaluationComponent } from './jury-evaluation/jury-evaluation.component';

// PrimeNG Modules
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';

@NgModule({
  declarations: [
    JuryDashboardComponent,
    JuryEvaluationComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    JuryRoutingModule,
    CardModule,
    ButtonModule,
    TableModule,
    DialogModule
  ]
})
export class JuryModule { }