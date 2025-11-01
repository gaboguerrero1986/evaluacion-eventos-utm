import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Metric {
  id: string;
  name: string;
  description: string;
  type: 'quantitative' | 'qualitative';
  weight: number;
  options?: MetricOption[];
  maxScore?: number;
  required: boolean;
  eventId: string;
  createdAt: Date;
}

export interface MetricOption {
  id: string;
  label: string;
  value: number | string;
}

export interface EvaluationForm {
  eventId: string;
  metrics: Metric[];
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MetricService {
  private apiUrl = `${environment.apiUrl}/metrics`;

  constructor(private http: HttpClient) {}

  getMetrics(): Observable<Metric[]> {
    return this.http.get<Metric[]>(this.apiUrl);
  }

  getMetricsByEvent(eventId: string): Observable<Metric[]> {
    return this.http.get<Metric[]>(`${this.apiUrl}/event/${eventId}`);
  }

  createMetric(metric: Partial<Metric>): Observable<Metric> {
    return this.http.post<Metric>(this.apiUrl, metric);
  }

  updateMetric(id: string, metric: Partial<Metric>): Observable<Metric> {
    return this.http.put<Metric>(`${this.apiUrl}/${id}`, metric);
  }

  deleteMetric(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  createEvaluationForm(form: EvaluationForm): Observable<EvaluationForm> {
    return this.http.post<EvaluationForm>(`${this.apiUrl}/forms`, form);
  }

  getEvaluationForm(eventId: string): Observable<EvaluationForm> {
    return this.http.get<EvaluationForm>(`${this.apiUrl}/forms/event/${eventId}`);
  }
}