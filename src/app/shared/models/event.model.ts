import { Metric } from './metric.model';

export interface Event {
  id: string;
  name: string;
  description: string;
  type: 'academic' | 'sociocultural';
  date: Date;
  location: string;
  organizer: string;
  maxParticipants: number;
  currentParticipants: number;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  evaluationMetrics: Metric[];
  createdAt: Date;
  updatedAt: Date;
}

export interface EventParticipant {
  eventId: string;
  userId: string;
  role: 'attendee' | 'organizer' | 'jury';
  registrationDate: Date;
}