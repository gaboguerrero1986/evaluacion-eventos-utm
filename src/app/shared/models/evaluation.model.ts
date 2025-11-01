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