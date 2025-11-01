import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-event-management',
  templateUrl: './event-management.component.html',
  styleUrls: ['./event-management.component.scss']
})
export class EventManagementComponent implements OnInit {
  events: any[] = [];
  eventForm: FormGroup;
  displayEventDialog = false;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.eventForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      type: ['academic', Validators.required],
      date: ['', Validators.required],
      location: ['', Validators.required],
      organizer: ['', Validators.required],
      maxParticipants: [100, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    // Datos de ejemplo
    this.events = [
      {
        id: '1',
        name: 'Seminario de Investigación',
        description: 'Seminario sobre métodos de investigación',
        type: 'academic',
        date: new Date('2024-12-15'),
        location: 'Auditorio Principal',
        organizer: 'Facultad de Ciencias',
        maxParticipants: 200,
        currentParticipants: 150,
        status: 'active'
      }
    ];
  }

  showEventDialog(): void {
    this.displayEventDialog = true;
    this.eventForm.reset({
      type: 'academic',
      maxParticipants: 100
    });
  }

  saveEvent(): void {
    if (this.eventForm.valid) {
      const eventData = this.eventForm.value;
      this.events.push({
        ...eventData,
        id: (this.events.length + 1).toString(),
        currentParticipants: 0,
        status: 'draft'
      });
      
      this.displayEventDialog = false;
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Evento creado correctamente'
      });
    }
  }
}