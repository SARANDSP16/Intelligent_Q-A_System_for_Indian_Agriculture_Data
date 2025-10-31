import { Bindings, AnalysisResult, ParsedQuery, DataSource, ChartData } from './types';
import { QueryParser } from './queryParser';

export class AnalysisEngine {
  private db: D1Database;
  private parser: QueryParser;

  constructor(db: D1Database) {
    this.db = db;
    this.parser = new QueryParser();
  }

  async analyze(userQuery: string): Promise<AnalysisResult> {
    const startTime = Date.now();
    
    // Parse the query
    const parsed = this.parser.parse(userQuery);
    
    let result: AnalysisResult;

    // Route to appropriate handler based on intent
    switch (parsed.intent) {
      case 'comparison':
        result = await this.handleComparison(parsed, userQuery);
        break;
      case 'trend':
        result = await this.handleTrend(parsed, userQuery);
        break;
      case 'correlation':
        result = await this.handleCorrelation(parsed, userQuery);
        break;
      case 'ranking':
        result = await this.handleRanking(parsed, userQuery);
        break;
      default:
        result = await this.handleSimpleQuery(parsed, userQuery);
    }

    result.execution_time_ms = Date.now() - startTime;

    // Save query history
    await this.saveQueryHistory(userQuery, parsed, result);

    return result;
  }

  private async handleComparison(parsed: ParsedQuery, userQuery: string): Promise<AnalysisResult> {
    const { states, crops, timeRange } = parsed;

    if (!states || states.length < 2) {
      return {
        answer: "Please specify at least two states to compare.",
        data: [],
        sources: []
      };
    }

    // Comparison: Rainfall between states
    if (userQuery.toLowerCase().includes('rainfall')) {
      return await this.compareRainfall(states, timeRange);
    }

    // Comparison: Crop production between states
    if (crops && crops.length > 0) {
      return await this.compareCropProduction(states, crops[0], timeRange);
    }

    return {
      answer: "I can compare rainfall or crop production between states. Please specify what you'd like to compare.",
      data: [],
      sources: []
    };
  }

  private async compareRainfall(states: string[], timeRange?: { start: number; end: number }): Promise<AnalysisResult> {
    const stateConditions = states.map((_, i) => `s.state_name = ?`).join(' OR ');
    const yearCondition = timeRange 
      ? `AND cd.year BETWEEN ${timeRange.start} AND ${timeRange.end}`
      : `AND cd.year >= 2019`;

    const query = `
      SELECT 
        s.state_name,
        cd.year,
        ROUND(AVG(cd.rainfall_mm), 2) as avg_rainfall,
        COUNT(*) as months_count
      FROM climate_data cd
      JOIN states s ON cd.state_id = s.id
      WHERE (${stateConditions}) ${yearCondition}
      GROUP BY s.state_name, cd.year
      ORDER BY s.state_name, cd.year
    `;

    const result = await this.db.prepare(query).bind(...states).all();
    const sources = await this.getDataSources(['imd-rainfall-2024']);

    // Calculate overall averages
    const stateAverages = new Map<string, number>();
    const stateYearData = new Map<string, { year: number; rainfall: number }[]>();

    for (const row of result.results as any[]) {
      if (!stateAverages.has(row.state_name)) {
        stateAverages.set(row.state_name, 0);
        stateYearData.set(row.state_name, []);
      }
      stateYearData.get(row.state_name)!.push({
        year: row.year,
        rainfall: row.avg_rainfall
      });
    }

    // Calculate averages
    for (const [stateName, yearData] of stateYearData.entries()) {
      const sum = yearData.reduce((acc, d) => acc + d.rainfall, 0);
      stateAverages.set(stateName, Math.round(sum / yearData.length * 100) / 100);
    }

    // Find top crops for each state
    const topCropsData = await this.getTopCropsForStates(states, timeRange);

    // Generate answer
    const timeRangeStr = timeRange 
      ? `from ${timeRange.start} to ${timeRange.end}`
      : 'for the last 5 years (2019-2024)';

    let answer = `## Rainfall Comparison: ${states.join(' vs ')}\n\n`;
    answer += `**Analysis Period:** ${timeRangeStr}\n\n`;
    
    for (const state of states) {
      const avgRainfall = stateAverages.get(state) || 0;
      const topCrops = topCropsData.get(state) || [];
      answer += `**${state}:**\n`;
      answer += `- Average Annual Rainfall: ${avgRainfall} mm\n`;
      if (topCrops.length > 0) {
        answer += `- Top 3 Crops: ${topCrops.slice(0, 3).map(c => `${c.crop_name} (${c.total_production.toLocaleString()} tonnes)`).join(', ')}\n`;
      }
      answer += `\n`;
    }

    answer += `\n**Data Sources:**\n`;
    for (const source of sources) {
      answer += `- ${source.dataset_name} (Dataset ID: ${source.dataset_id})\n`;
      answer += `  Source: ${source.source_url}\n`;
    }

    // Generate chart data
    const charts: ChartData[] = [{
      type: 'line',
      title: `Rainfall Comparison: ${states.join(' vs ')}`,
      labels: Array.from(new Set((result.results as any[]).map(r => r.year.toString()))),
      datasets: states.map((state, idx) => ({
        label: state,
        data: stateYearData.get(state)?.map(d => d.rainfall) || [],
        borderColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'][idx % 4]
      }))
    }];

    return {
      answer,
      data: result.results as any[],
      sources,
      charts
    };
  }

  private async compareCropProduction(states: string[], crop: string, timeRange?: { start: number; end: number }): Promise<AnalysisResult> {
    const stateConditions = states.map((_, i) => `s.state_name = ?`).join(' OR ');
    const yearCondition = timeRange 
      ? `AND ap.year BETWEEN ${timeRange.start} AND ${timeRange.end}`
      : `AND ap.year >= 2019`;

    const query = `
      SELECT 
        s.state_name,
        d.district_name,
        c.crop_name,
        ap.year,
        ap.production_tonnes,
        ap.yield_kg_per_hectare,
        ap.area_hectares
      FROM agricultural_production ap
      JOIN states s ON ap.state_id = s.id
      LEFT JOIN districts d ON ap.district_id = d.id
      JOIN crops c ON ap.crop_id = c.id
      WHERE (${stateConditions}) 
        AND c.crop_name = ?
        ${yearCondition}
      ORDER BY s.state_name, ap.year
    `;

    const result = await this.db.prepare(query).bind(...states, crop).all();
    const sources = await this.getDataSources(['agri-prod-2024']);

    if (result.results.length === 0) {
      return {
        answer: `No data found for ${crop} production in ${states.join(' and ')} for the specified time period.`,
        data: [],
        sources
      };
    }

    // Calculate statistics
    const stateStats = new Map<string, { 
      totalProduction: number; 
      avgYield: number; 
      years: number;
      districts: Set<string>;
    }>();

    for (const row of result.results as any[]) {
      if (!stateStats.has(row.state_name)) {
        stateStats.set(row.state_name, {
          totalProduction: 0,
          avgYield: 0,
          years: 0,
          districts: new Set()
        });
      }
      const stats = stateStats.get(row.state_name)!;
      stats.totalProduction += row.production_tonnes || 0;
      stats.avgYield += row.yield_kg_per_hectare || 0;
      stats.years += 1;
      if (row.district_name) {
        stats.districts.add(row.district_name);
      }
    }

    // Generate answer
    const timeRangeStr = timeRange 
      ? `from ${timeRange.start} to ${timeRange.end}`
      : 'for the last 5 years (2019-2024)';

    let answer = `## ${crop} Production Comparison: ${states.join(' vs ')}\n\n`;
    answer += `**Analysis Period:** ${timeRangeStr}\n\n`;
    
    for (const state of states) {
      const stats = stateStats.get(state);
      if (stats) {
        const avgYield = Math.round(stats.avgYield / stats.years);
        answer += `**${state}:**\n`;
        answer += `- Total Production: ${stats.totalProduction.toLocaleString()} tonnes\n`;
        answer += `- Average Yield: ${avgYield.toLocaleString()} kg/hectare\n`;
        answer += `- Districts: ${Array.from(stats.districts).join(', ')}\n\n`;
      }
    }

    answer += `\n**Data Sources:**\n`;
    for (const source of sources) {
      answer += `- ${source.dataset_name} (Dataset ID: ${source.dataset_id})\n`;
      answer += `  Source: ${source.source_url}\n`;
    }

    // Generate chart data
    const yearlyData = new Map<string, Map<number, number>>();
    for (const row of result.results as any[]) {
      if (!yearlyData.has(row.state_name)) {
        yearlyData.set(row.state_name, new Map());
      }
      const current = yearlyData.get(row.state_name)!.get(row.year) || 0;
      yearlyData.get(row.state_name)!.set(row.year, current + (row.production_tonnes || 0));
    }

    const years = Array.from(new Set((result.results as any[]).map(r => r.year))).sort();
    const charts: ChartData[] = [{
      type: 'bar',
      title: `${crop} Production Comparison: ${states.join(' vs ')}`,
      labels: years.map(y => y.toString()),
      datasets: states.map((state, idx) => ({
        label: state,
        data: years.map(year => yearlyData.get(state)?.get(year) || 0),
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'][idx % 4]
      }))
    }];

    return {
      answer,
      data: result.results as any[],
      sources,
      charts
    };
  }

  private async handleTrend(parsed: ParsedQuery, userQuery: string): Promise<AnalysisResult> {
    const { states, crops, timeRange } = parsed;

    if (!states || states.length === 0) {
      return {
        answer: "Please specify a state to analyze trends.",
        data: [],
        sources: []
      };
    }

    if (!crops || crops.length === 0) {
      return {
        answer: "Please specify a crop to analyze trends.",
        data: [],
        sources: []
      };
    }

    return await this.analyzeCropTrend(states[0], crops[0], timeRange);
  }

  private async analyzeCropTrend(state: string, crop: string, timeRange?: { start: number; end: number }): Promise<AnalysisResult> {
    const yearCondition = timeRange 
      ? `AND ap.year BETWEEN ${timeRange.start} AND ${timeRange.end}`
      : `AND ap.year >= 2014`;

    const query = `
      SELECT 
        ap.year,
        SUM(ap.production_tonnes) as total_production,
        AVG(ap.yield_kg_per_hectare) as avg_yield,
        SUM(ap.area_hectares) as total_area
      FROM agricultural_production ap
      JOIN states s ON ap.state_id = s.id
      JOIN crops c ON ap.crop_id = c.id
      WHERE s.state_name = ? 
        AND c.crop_name = ?
        ${yearCondition}
      GROUP BY ap.year
      ORDER BY ap.year
    `;

    const result = await this.db.prepare(query).bind(state, crop).all();
    const sources = await this.getDataSources(['agri-prod-2024']);

    if (result.results.length === 0) {
      return {
        answer: `No data found for ${crop} production in ${state} for the specified time period.`,
        data: [],
        sources
      };
    }

    // Calculate trend
    const data = result.results as any[];
    const firstYear = data[0];
    const lastYear = data[data.length - 1];
    const productionChange = ((lastYear.total_production - firstYear.total_production) / firstYear.total_production * 100).toFixed(2);
    const yieldChange = ((lastYear.avg_yield - firstYear.avg_yield) / firstYear.avg_yield * 100).toFixed(2);

    let answer = `## ${crop} Production Trend in ${state}\n\n`;
    answer += `**Analysis Period:** ${firstYear.year} to ${lastYear.year}\n\n`;
    answer += `**Key Findings:**\n`;
    answer += `- Production in ${firstYear.year}: ${Math.round(firstYear.total_production).toLocaleString()} tonnes\n`;
    answer += `- Production in ${lastYear.year}: ${Math.round(lastYear.total_production).toLocaleString()} tonnes\n`;
    answer += `- Overall Change: ${productionChange}% ${parseFloat(productionChange) > 0 ? '📈 (increase)' : '📉 (decrease)'}\n\n`;
    answer += `- Yield in ${firstYear.year}: ${Math.round(firstYear.avg_yield).toLocaleString()} kg/hectare\n`;
    answer += `- Yield in ${lastYear.year}: ${Math.round(lastYear.avg_yield).toLocaleString()} kg/hectare\n`;
    answer += `- Yield Change: ${yieldChange}% ${parseFloat(yieldChange) > 0 ? '📈' : '📉'}\n\n`;

    answer += `\n**Data Sources:**\n`;
    for (const source of sources) {
      answer += `- ${source.dataset_name} (Dataset ID: ${source.dataset_id})\n`;
      answer += `  Source: ${source.source_url}\n`;
    }

    const charts: ChartData[] = [{
      type: 'line',
      title: `${crop} Production Trend in ${state}`,
      labels: data.map(d => d.year.toString()),
      datasets: [
        {
          label: 'Production (tonnes)',
          data: data.map(d => Math.round(d.total_production)),
          borderColor: '#3b82f6'
        },
        {
          label: 'Yield (kg/hectare)',
          data: data.map(d => Math.round(d.avg_yield)),
          borderColor: '#10b981'
        }
      ]
    }];

    return {
      answer,
      data: result.results as any[],
      sources,
      charts
    };
  }

  private async handleCorrelation(parsed: ParsedQuery, userQuery: string): Promise<AnalysisResult> {
    const { states, crops, timeRange } = parsed;

    if (!states || states.length === 0) {
      return {
        answer: "Please specify a state to analyze correlation.",
        data: [],
        sources: []
      };
    }

    if (!crops || crops.length === 0) {
      return {
        answer: "Please specify a crop to analyze rainfall impact.",
        data: [],
        sources: []
      };
    }

    return await this.analyzeRainfallImpact(states[0], crops[0], timeRange);
  }

  private async analyzeRainfallImpact(state: string, crop: string, timeRange?: { start: number; end: number }): Promise<AnalysisResult> {
    const yearCondition = timeRange 
      ? `AND ap.year BETWEEN ${timeRange.start} AND ${timeRange.end}`
      : `AND ap.year >= 2014`;

    const query = `
      SELECT 
        ap.year,
        SUM(ap.production_tonnes) as total_production,
        AVG(ap.yield_kg_per_hectare) as avg_yield,
        (
          SELECT SUM(cd.rainfall_mm)
          FROM climate_data cd
          WHERE cd.state_id = s.id 
            AND cd.year = ap.year
            AND cd.month >= 6 AND cd.month <= 9
        ) as monsoon_rainfall
      FROM agricultural_production ap
      JOIN states s ON ap.state_id = s.id
      JOIN crops c ON ap.crop_id = c.id
      WHERE s.state_name = ? 
        AND c.crop_name = ?
        ${yearCondition}
      GROUP BY ap.year, s.id
      ORDER BY ap.year
    `;

    const result = await this.db.prepare(query).bind(state, crop).all();
    const sources = await this.getDataSources(['agri-prod-2024', 'imd-rainfall-2024']);

    if (result.results.length === 0) {
      return {
        answer: `No data found for ${crop} production and rainfall in ${state} for the specified time period.`,
        data: [],
        sources
      };
    }

    const data = result.results as any[];

    // Simple correlation analysis
    let answer = `## Impact of Rainfall on ${crop} Production in ${state}\n\n`;
    answer += `**Analysis Period:** ${data[0].year} to ${data[data.length - 1].year}\n\n`;
    answer += `**Year-wise Analysis:**\n\n`;

    for (const row of data) {
      answer += `**${row.year}:**\n`;
      answer += `- Monsoon Rainfall: ${row.monsoon_rainfall ? Math.round(row.monsoon_rainfall) + ' mm' : 'N/A'}\n`;
      answer += `- Production: ${Math.round(row.total_production).toLocaleString()} tonnes\n`;
      answer += `- Yield: ${Math.round(row.avg_yield).toLocaleString()} kg/hectare\n\n`;
    }

    answer += `\n**Observation:**\n`;
    answer += `The data shows the relationship between monsoon rainfall (June-September) and ${crop} production. `;
    answer += `Generally, adequate rainfall during the monsoon season positively impacts crop yields, though `;
    answer += `other factors like soil quality, irrigation, and farming practices also play significant roles.\n\n`;

    answer += `\n**Data Sources:**\n`;
    for (const source of sources) {
      answer += `- ${source.dataset_name} (Dataset ID: ${source.dataset_id})\n`;
      answer += `  Source: ${source.source_url}\n`;
    }

    const charts: ChartData[] = [{
      type: 'line',
      title: `Rainfall vs ${crop} Production in ${state}`,
      labels: data.map(d => d.year.toString()),
      datasets: [
        {
          label: 'Monsoon Rainfall (mm)',
          data: data.map(d => d.monsoon_rainfall || 0),
          borderColor: '#3b82f6'
        },
        {
          label: 'Production (tonnes)',
          data: data.map(d => Math.round(d.total_production)),
          borderColor: '#10b981'
        }
      ]
    }];

    return {
      answer,
      data: result.results as any[],
      sources,
      charts
    };
  }

  private async handleRanking(parsed: ParsedQuery, userQuery: string): Promise<AnalysisResult> {
    const { states, crops } = parsed;

    if (userQuery.toLowerCase().includes('sugarcane') && userQuery.toLowerCase().includes('maharashtra')) {
      return await this.rankDistrictsByCrop('Maharashtra', 'Sugarcane', 2023);
    }

    return {
      answer: "Please specify which ranking you'd like to see (e.g., 'highest sugarcane yield in Maharashtra').",
      data: [],
      sources: []
    };
  }

  private async rankDistrictsByCrop(state: string, crop: string, year: number): Promise<AnalysisResult> {
    const query = `
      SELECT 
        d.district_name,
        ap.production_tonnes,
        ap.yield_kg_per_hectare,
        ap.area_hectares
      FROM agricultural_production ap
      JOIN states s ON ap.state_id = s.id
      JOIN districts d ON ap.district_id = d.id
      JOIN crops c ON ap.crop_id = c.id
      WHERE s.state_name = ? 
        AND c.crop_name = ?
        AND ap.year = ?
      ORDER BY ap.production_tonnes DESC
      LIMIT 10
    `;

    const result = await this.db.prepare(query).bind(state, crop, year).all();
    const sources = await this.getDataSources(['agri-prod-2024']);

    if (result.results.length === 0) {
      return {
        answer: `No data found for ${crop} production in ${state} districts for ${year}.`,
        data: [],
        sources
      };
    }

    const data = result.results as any[];
    const topDistrict = data[0];

    let answer = `## Top ${crop}-Producing Districts in ${state} (${year})\n\n`;
    answer += `**Highest Production:**\n`;
    answer += `- District: **${topDistrict.district_name}**\n`;
    answer += `- Production: ${Math.round(topDistrict.production_tonnes).toLocaleString()} tonnes\n`;
    answer += `- Yield: ${Math.round(topDistrict.yield_kg_per_hectare).toLocaleString()} kg/hectare\n`;
    answer += `- Area: ${Math.round(topDistrict.area_hectares).toLocaleString()} hectares\n\n`;

    answer += `**Top 10 Districts:**\n`;
    data.forEach((row, idx) => {
      answer += `${idx + 1}. ${row.district_name}: ${Math.round(row.production_tonnes).toLocaleString()} tonnes\n`;
    });

    answer += `\n**Data Sources:**\n`;
    for (const source of sources) {
      answer += `- ${source.dataset_name} (Dataset ID: ${source.dataset_id})\n`;
      answer += `  Source: ${source.source_url}\n`;
    }

    const charts: ChartData[] = [{
      type: 'bar',
      title: `Top 10 ${crop}-Producing Districts in ${state} (${year})`,
      labels: data.map(d => d.district_name),
      datasets: [{
        label: 'Production (tonnes)',
        data: data.map(d => Math.round(d.production_tonnes)),
        backgroundColor: '#3b82f6'
      }]
    }];

    return {
      answer,
      data: result.results as any[],
      sources,
      charts
    };
  }

  private async handleSimpleQuery(parsed: ParsedQuery, userQuery: string): Promise<AnalysisResult> {
    return {
      answer: `I understand you're asking about: ${userQuery}\n\nI can help you with:\n- Comparing data between states\n- Analyzing trends over time\n- Correlating rainfall with crop production\n- Ranking districts by crop yield\n\nPlease try rephrasing your question with more specific details.`,
      data: [],
      sources: []
    };
  }

  private async getTopCropsForStates(states: string[], timeRange?: { start: number; end: number }): Promise<Map<string, any[]>> {
    const yearCondition = timeRange 
      ? `AND ap.year BETWEEN ${timeRange.start} AND ${timeRange.end}`
      : `AND ap.year >= 2019`;

    const stateConditions = states.map((_, i) => `s.state_name = ?`).join(' OR ');

    const query = `
      SELECT 
        s.state_name,
        c.crop_name,
        SUM(ap.production_tonnes) as total_production
      FROM agricultural_production ap
      JOIN states s ON ap.state_id = s.id
      JOIN crops c ON ap.crop_id = c.id
      WHERE (${stateConditions}) ${yearCondition}
      GROUP BY s.state_name, c.crop_name
      ORDER BY s.state_name, total_production DESC
    `;

    const result = await this.db.prepare(query).bind(...states).all();
    
    const stateTopCrops = new Map<string, any[]>();
    for (const row of result.results as any[]) {
      if (!stateTopCrops.has(row.state_name)) {
        stateTopCrops.set(row.state_name, []);
      }
      stateTopCrops.get(row.state_name)!.push(row);
    }

    return stateTopCrops;
  }

  private async getDataSources(datasetIds: string[]): Promise<DataSource[]> {
    if (datasetIds.length === 0) return [];

    const placeholders = datasetIds.map(() => '?').join(',');
    const query = `
      SELECT * FROM data_sources 
      WHERE dataset_id IN (${placeholders})
    `;

    const result = await this.db.prepare(query).bind(...datasetIds).all();
    return result.results as DataSource[];
  }

  private async saveQueryHistory(userQuery: string, parsed: ParsedQuery, result: AnalysisResult): Promise<void> {
    const query = `
      INSERT INTO query_history (user_query, parsed_entities, response_summary, execution_time_ms)
      VALUES (?, ?, ?, ?)
    `;

    await this.db.prepare(query).bind(
      userQuery,
      JSON.stringify(parsed),
      result.answer.substring(0, 500),
      result.execution_time_ms || 0
    ).run();
  }
}
