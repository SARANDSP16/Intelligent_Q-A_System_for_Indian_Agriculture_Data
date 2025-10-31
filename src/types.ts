// Cloudflare Bindings Type
export type Bindings = {
  DB: D1Database;
  AI: any;
};

// Database Models
export interface State {
  id: number;
  state_name: string;
  state_code: string;
  created_at: string;
}

export interface District {
  id: number;
  district_name: string;
  state_id: number;
  district_code: string | null;
  created_at: string;
}

export interface Crop {
  id: number;
  crop_name: string;
  crop_category: string | null;
  crop_season: string | null;
  created_at: string;
}

export interface AgriculturalProduction {
  id: number;
  state_id: number;
  district_id: number | null;
  crop_id: number;
  year: number;
  season: string | null;
  area_hectares: number | null;
  production_tonnes: number | null;
  yield_kg_per_hectare: number | null;
  dataset_id: string | null;
  source_url: string | null;
  created_at: string;
}

export interface ClimateData {
  id: number;
  state_id: number;
  district_id: number | null;
  year: number;
  month: number | null;
  rainfall_mm: number | null;
  min_temperature_celsius: number | null;
  max_temperature_celsius: number | null;
  avg_temperature_celsius: number | null;
  humidity_percent: number | null;
  dataset_id: string | null;
  source_url: string | null;
  created_at: string;
}

export interface DataSource {
  id: number;
  dataset_id: string;
  dataset_name: string;
  source: string;
  source_url: string | null;
  last_updated: string | null;
  access_date: string | null;
  description: string | null;
  created_at: string;
}

export interface QueryHistory {
  id: number;
  user_query: string;
  parsed_entities: string | null;
  sql_query: string | null;
  response_summary: string | null;
  execution_time_ms: number | null;
  created_at: string;
}

// API Response Types
export interface AnalysisResult {
  answer: string;
  data: any[];
  sources: DataSource[];
  charts?: ChartData[];
  sql_query?: string;
  execution_time_ms?: number;
}

export interface ChartData {
  type: 'line' | 'bar' | 'pie';
  title: string;
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string;
  }[];
}

// Query Parser Types
export interface ParsedQuery {
  states?: string[];
  districts?: string[];
  crops?: string[];
  years?: number[];
  metrics?: string[];
  comparison?: boolean;
  timeRange?: {
    start: number;
    end: number;
  };
  intent: 'comparison' | 'trend' | 'correlation' | 'ranking' | 'simple_query';
}
