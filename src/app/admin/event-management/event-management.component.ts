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
  isEditing = false;
  editingEventId: string | null = null;

  eventTypes = [
    { label: 'Académico', value: 'academic' },
    { label: 'Sociocultural', value: 'sociocultural' }
  ];

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.eventForm = this.createEventForm();
  }

  ngOnInit(): void {
    this.loadEvents();
  }

  createEventForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      type: ['academic', Validators.required],
      date: ['', Validators.required],
      location: ['', Validators.required],
      organizer: ['', Validators.required],
      maxParticipants: [100, [Validators.required, Validators.min(1), Validators.max(1000)]]
    });
  }

  loadEvents(): void {
    // Datos de ejemplo
    this.events = [
      {
        id: '1',
        name: 'Seminario de Investigación',
        description: 'Seminario sobre métodos de investigación avanzada',
        type: 'academic',
        date: new Date('2024-12-15'),
        location: 'Auditorio Principal',
        organizer: 'Facultad de Ciencias',
        maxParticipants: 200,
        currentParticipants: 150,
        status: 'active'
      },
      {
        id: '2',
        name: 'Festival Cultural',
        description: 'Festival de música y danza tradicional',
        type: 'sociocultural',
        date: new Date('2024-11-20'),
        location: 'Plaza Central',
        organizer: 'Departamento de Cultura',
        maxParticipants: 500,
        currentParticipants: 320,
        status: 'active'
      }
    ];
  }

  showEventDialog(event?: any): void {
    this.displayEventDialog = true;
    
    if (event) {
      // Modo edición
      this.isEditing = true;
      this.editingEventId = event.id;
      this.eventForm.patchValue({
        name: event.name,
        description: event.description,
        type: event.type,
        date: this.formatDateForInput(event.date),
        location: event.location,
        organizer: event.organizer,
        maxParticipants: event.maxParticipants
      });
    } else {
      // Modo creación
      this.isEditing = false;
      this.editingEventId = null;
      this.eventForm.reset({
        type: 'academic',
        maxParticipants: 100
      });
    }
  }

  private formatDateForInput(date: Date): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const day = ('0' + d.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  saveEvent(): void {
    if (this.eventForm.valid) {
      const eventData = this.eventForm.value;
      
      if (this.isEditing && this.editingEventId) {
        // Actualizar evento existente
        const index = this.events.findIndex(e => e.id === this.editingEventId);
        if (index !== -1) {
          this.events[index] = {
            ...this.events[index],
            ...eventData,
            date: new Date(eventData.date)
          };
        }
      } else {
        // Crear nuevo evento
        const newEvent = {
          ...eventData,
          id: (this.events.length + 1).toString(),
          date: new Date(eventData.date),
          currentParticipants: 0,
          status: 'draft',
          createdAt: new Date()
        };
        this.events.push(newEvent);
      }
      
      this.displayEventDialog = false;
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: this.isEditing ? 'Evento actualizado correctamente' : 'Evento creado correctamente'
      });
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Por favor complete todos los campos requeridos'
      });
    }
  }

  deleteEvent(eventId: string): void {
    this.events = this.events.filter(e => e.id !== eventId);
    this.messageService.add({
      severity: 'success',
      summary: 'Éxito',
      detail: 'Evento eliminado correctamente'
    });
  }

  getEventTypeLabel(type: string): string {
    return type === 'academic' ? 'Académico' : 'Sociocultural';
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'active': return 'status-active';
      case 'draft': return 'status-draft';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-draft';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'active': return 'Activo';
      case 'draft': return 'Borrador';
      case 'completed': return 'Completado';
      case 'cancelled': return 'Cancelado';
      default: return status;
    }
  }
}