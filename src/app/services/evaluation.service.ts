import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Evaluation {
  id: string;
  eventId: string;
  evaluatorId: string;
  evaluatorRole: 'student' | 'external' | 'jury';
  metrics: EvaluationMetric[];
  overallScore: number;
  comments: string;
  submittedAt: Date;
  isAnonymous: boolean;
}

export interface EvaluationMetric {
  metricId: string;
  score?: number;
  comment?: string;
  selectedOption?: string;
}

export interface EvaluationSummary {
  eventId: string;
  totalEvaluations: number;
  averageScore: number;
  metricAverages: { [metricId: string]: number };
  sentimentAnalysis: SentimentAnalysis;
  commonThemes: string[];
}

export interface SentimentAnalysis {
  positive: number;
  negative: number;
  neutral: number;
  overallSentiment: 'positive' | 'negative' | 'neutral';
}

@Injectable({
  providedIn: 'root'
})
export class EvaluationService {
  private apiUrl = `${environment.apiUrl}/evaluations`;

  constructor(private http: HttpClient) {}

  submitEvaluation(evaluation: Partial<Evaluation>): Observable<Evaluation> {
    return this.http.post<Evaluation>(this.apiUrl, evaluation);
  }

  getEvaluationsByEvent(eventId: string): Observable<Evaluation[]> {
    return this.http.get<Evaluation[]>(`${this.apiUrl}/event/${eventId}`);
  }

  getEvaluationSummary(eventId: string): Observable<EvaluationSummary> {
    return this.http.get<EvaluationSummary>(`${this.apiUrl}/summary/event/${eventId}`);
  }

  getUserEvaluations(userId: string): Observable<Evaluation[]> {
    return this.http.get<Evaluation[]>(`${this.apiUrl}/user/${userId}`);
  }

  deleteEvaluation(evaluationId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${evaluationId}`);
  }
}