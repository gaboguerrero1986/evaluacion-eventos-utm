import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-jury-management',
  templateUrl: './jury-management.component.html',
  styleUrls: ['./jury-management.component.scss']
})
export class JuryManagementComponent implements OnInit {
  jurors: any[] = [];
  juryForm: FormGroup;
  displayJuryDialog = false;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.juryForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      specialty: ['', Validators.required],
      verificationCode: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadJurors();
  }

  loadJurors(): void {
    // Datos de ejemplo
    this.jurors = [
      {
        id: '1',
        name: 'Dr. Juan Pérez',
        email: 'juan.perez@utm.edu.ec',
        specialty: 'Ciencias de la Computación',
        verificationCode: 'JURY001',
        isActive: true
      },
      {
        id: '2',
        name: 'Dra. María García',
        email: 'maria.garcia@utm.edu.ec',
        specialty: 'Administración',
        verificationCode: 'JURY002',
        isActive: true
      }
    ];
  }

  showJuryDialog(): void {
    this.displayJuryDialog = true;
    this.juryForm.reset();
  }

  saveJury(): void {
    if (this.juryForm.valid) {
      const juryData = this.juryForm.value;
      this.jurors.push({
        ...juryData,
        id: (this.jurors.length + 1).toString(),
        isActive: true
      });
      
      this.displayJuryDialog = false;
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Jurado registrado correctamente'
      });
    }
  }
}