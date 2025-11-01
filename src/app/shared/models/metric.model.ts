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