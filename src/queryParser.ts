import { ParsedQuery } from './types';

// Simple NLP-based query parser for agriculture and climate queries
export class QueryParser {
  private states = [
    'Tamil Nadu', 'Kerala', 'Maharashtra', 'Odisha', 'Punjab',
    'Uttar Pradesh', 'West Bengal', 'Karnataka', 'Andhra Pradesh', 'Telangana'
  ];

  private crops = [
    'Rice', 'Wheat', 'Sugarcane', 'Cotton', 'Jowar', 'Bajra',
    'Maize', 'Groundnut', 'Soybean', 'Tea', 'Coffee', 'Coconut'
  ];

  private metrics = [
    'production', 'yield', 'area', 'rainfall', 'temperature',
    'humidity', 'crop', 'harvest'
  ];

  parse(query: string): ParsedQuery {
    const lowerQuery = query.toLowerCase();
    const parsed: ParsedQuery = {
      intent: this.detectIntent(lowerQuery)
    };

    // Extract states
    parsed.states = this.extractStates(lowerQuery);

    // Extract crops
    parsed.crops = this.extractCrops(lowerQuery);

    // Extract years
    parsed.years = this.extractYears(lowerQuery);

    // Extract time range
    parsed.timeRange = this.extractTimeRange(lowerQuery);

    // Check if it's a comparison query
    parsed.comparison = this.isComparisonQuery(lowerQuery);

    // Extract metrics
    parsed.metrics = this.extractMetrics(lowerQuery);

    return parsed;
  }

  private detectIntent(query: string): ParsedQuery['intent'] {
    if (query.match(/compare|vs|versus|difference|between/i)) {
      return 'comparison';
    }
    if (query.match(/trend|over time|last \d+ years|decade|growth|increase|decrease/i)) {
      return 'trend';
    }
    if (query.match(/impact|correlation|affect|relationship|influence/i)) {
      return 'correlation';
    }
    if (query.match(/highest|lowest|top|best|worst|rank|most|least/i)) {
      return 'ranking';
    }
    return 'simple_query';
  }

  private extractStates(query: string): string[] {
    const found: string[] = [];
    for (const state of this.states) {
      if (query.toLowerCase().includes(state.toLowerCase())) {
        found.push(state);
      }
    }
    return found;
  }

  private extractCrops(query: string): string[] {
    const found: string[] = [];
    for (const crop of this.crops) {
      if (query.toLowerCase().includes(crop.toLowerCase())) {
        found.push(crop);
      }
    }
    return found;
  }

  private extractYears(query: string): number[] {
    const years: number[] = [];
    const yearMatches = query.match(/\b(19|20)\d{2}\b/g);
    if (yearMatches) {
      years.push(...yearMatches.map(y => parseInt(y)));
    }
    return years;
  }

  private extractTimeRange(query: string): { start: number; end: number } | undefined {
    const currentYear = 2024;
    
    // Match "last X years"
    const lastYearsMatch = query.match(/last\s+(\d+)\s+years?/i);
    if (lastYearsMatch) {
      const years = parseInt(lastYearsMatch[1]);
      return {
        start: currentYear - years + 1,
        end: currentYear
      };
    }

    // Match "decade"
    if (query.match(/decade/i)) {
      return {
        start: currentYear - 10,
        end: currentYear
      };
    }

    // Match year ranges like "2019-2024" or "2019 to 2024"
    const rangeMatch = query.match(/(\d{4})\s*(?:-|to)\s*(\d{4})/i);
    if (rangeMatch) {
      return {
        start: parseInt(rangeMatch[1]),
        end: parseInt(rangeMatch[2])
      };
    }

    // Extract specific years mentioned
    const years = this.extractYears(query);
    if (years.length >= 2) {
      return {
        start: Math.min(...years),
        end: Math.max(...years)
      };
    }

    return undefined;
  }

  private isComparisonQuery(query: string): boolean {
    return /compare|vs|versus|difference|between/i.test(query);
  }

  private extractMetrics(query: string): string[] {
    const found: string[] = [];
    for (const metric of this.metrics) {
      if (query.toLowerCase().includes(metric)) {
        found.push(metric);
      }
    }
    return found;
  }
}
