# Project Samarth - Intelligent Q&A System for India's Agriculture & Climate Data

## 🎯 Project Overview

**Project Samarth** is an intelligent Q&A system that enables natural language queries on India's agricultural and climate data from data.gov.in. The system uses advanced query parsing, data analysis, and visualization capabilities to provide traceable, data-backed answers with source citations.

## 🌐 Live URLs

- **Development Server**: https://3000-iu9ba8zqabegw7vvsprec-de59bda9.sandbox.novita.ai
- **GitHub Repository**: (To be deployed)
- **Production (Cloudflare Pages)**: (To be deployed)

## ✨ Key Features

### ✅ Currently Implemented

1. **Intelligent Natural Language Processing**
   - Parse complex queries about agriculture and climate data
   - Extract entities (states, crops, years, metrics)
   - Detect query intent (comparison, trend, correlation, ranking)

2. **Comprehensive Data Storage**
   - 10 Indian states with district-level data
   - 12 major crops (Rice, Wheat, Sugarcane, Cotton, etc.)
   - 28 agricultural production records (2014-2024)
   - 100 climate records (rainfall data from IMD)
   - Full data source registry with citations

3. **Advanced Query Capabilities**
   - **Comparison Queries**: Compare rainfall/production between states
   - **Trend Analysis**: Analyze crop production trends over decades
   - **Correlation Analysis**: Study rainfall impact on crop yields
   - **Ranking Queries**: Find top-performing districts/crops

4. **Interactive Frontend**
   - Chat-based interface for natural conversations
   - Real-time chart generation (Line, Bar, Pie charts)
   - Markdown-rendered responses with formatting
   - Example queries for quick start
   - Database statistics dashboard
   - Data sources viewer with full citations

5. **Data Traceability**
   - Every response includes dataset IDs
   - Source URLs from data.gov.in
   - Access dates and last updated timestamps
   - Query history tracking

## 📊 Data Architecture

### Database Schema (Cloudflare D1 SQLite)

**Core Tables:**
- `states` - Master list of Indian states
- `districts` - District-level geographic data
- `crops` - Crop types with categories and seasons
- `agricultural_production` - Production data (area, yield, production)
- `climate_data` - Rainfall, temperature, humidity data
- `data_sources` - Registry of all data sources with citations
- `query_history` - Analytics on user queries

**Data Sources:**
- **Agricultural Production Statistics** (Dataset ID: agri-prod-2024)
  - Source: Ministry of Agriculture, data.gov.in
  - URL: https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics
  
- **IMD Annual Rainfall Data** (Dataset ID: imd-rainfall-2024)
  - Source: India Meteorological Department
  - URL: https://data.gov.in/catalog/rainfall-statistics

### Data Models

```typescript
// Production Record
{
  state: string,
  district: string,
  crop: string,
  year: number,
  area_hectares: number,
  production_tonnes: number,
  yield_kg_per_hectare: number,
  dataset_id: string,
  source_url: string
}

// Climate Record
{
  state: string,
  year: number,
  month: number,
  rainfall_mm: number,
  temperature_celsius: number,
  dataset_id: string,
  source_url: string
}
```

## 🔧 API Endpoints

### Core Endpoints

- `GET /api/health` - Health check
- `POST /api/query` - Main Q&A endpoint
  ```json
  {
    "question": "Compare rainfall in Tamil Nadu and Kerala"
  }
  ```
- `GET /api/states` - List all states
- `GET /api/crops` - List all crops
- `GET /api/stats` - Database statistics
- `GET /api/sources` - All data sources
- `GET /api/history` - Query history (last 20)

### Example Queries

1. **Rainfall Comparison**
   ```
   Compare average annual rainfall in Tamil Nadu and Kerala for the last 5 years
   ```

2. **Crop Yield Ranking**
   ```
   Which district in Maharashtra has the highest sugarcane yield in 2023?
   ```

3. **Correlation Analysis**
   ```
   Analyze the impact of rainfall on rice production in Odisha over the last decade
   ```

4. **Production Comparison**
   ```
   Compare rice production between Tamil Nadu and Kerala from 2019 to 2024
   ```

## 🏗️ Technical Architecture

### Tech Stack

**Backend:**
- **Framework**: Hono (lightweight, fast edge framework)
- **Runtime**: Cloudflare Workers
- **Database**: Cloudflare D1 (SQLite)
- **Language**: TypeScript

**Frontend:**
- **UI Framework**: TailwindCSS (CDN)
- **Charts**: Chart.js
- **Markdown**: Marked.js
- **Icons**: Font Awesome

### Project Structure

```
webapp/
├── src/
│   ├── index.tsx           # Main Hono app with API routes
│   ├── types.ts            # TypeScript type definitions
│   ├── queryParser.ts      # NLP query parser
│   └── analysisEngine.ts   # Query execution & analysis
├── public/
│   └── static/
│       └── app.js          # Frontend JavaScript
├── migrations/
│   └── 0001_initial_schema.sql  # Database schema
├── seed.sql                # Sample data
├── ecosystem.config.cjs    # PM2 configuration
├── wrangler.jsonc         # Cloudflare configuration
└── package.json
```

### System Flow

```
User Query → Query Parser → Intent Detection → Analysis Engine → Database Query → Response Generation → Chart Rendering
```

## 🚀 Deployment

### Local Development (Sandbox)

```bash
# Build the project
npm run build

# Apply database migrations
npm run db:migrate:local

# Seed sample data
npm run db:seed

# Start development server with PM2
pm2 start ecosystem.config.cjs

# Test the application
curl http://localhost:3000/api/health
```

### Production Deployment (Cloudflare Pages)

**Prerequisites:**
1. Cloudflare account with API token
2. D1 database created: `samarth-production` (ID: 87f12659-3b70-4543-bae9-48b6d307ea9a)

**Steps:**

```bash
# 1. Setup Cloudflare authentication
# Call setup_cloudflare_api_key tool

# 2. Apply migrations to production database
npm run db:migrate:prod

# 3. Create Cloudflare Pages project
npx wrangler pages project create samarth --production-branch main

# 4. Deploy to production
npm run deploy

# Production URL will be: https://samarth.pages.dev
```

### GitHub Integration

```bash
# 1. Setup GitHub authentication
# Call setup_github_environment tool

# 2. Push to GitHub
git remote add origin https://github.com/USERNAME/project-samarth.git
git push -u origin main
```

## 📈 Future Enhancements

### Phase 2 (Not Yet Implemented)

1. **Enhanced Data Integration**
   - Automated monthly data sync from data.gov.in APIs
   - Support for more data sources (temperature, soil, irrigation)
   - District-level rainfall data

2. **Advanced Analytics**
   - Machine learning for yield prediction
   - Correlation coefficients calculation
   - Seasonal pattern analysis
   - Drought/flood impact assessment

3. **Improved NLP**
   - Integration with OpenAI GPT for better understanding
   - Support for Hindi and regional language queries
   - Context-aware follow-up questions

4. **Extended Features**
   - Export reports to PDF
   - Custom dashboard creation
   - Email alerts for data updates
   - Mobile-responsive PWA

5. **More Data Coverage**
   - All Indian states and union territories
   - More crops (50+ varieties)
   - Historical data (1990-present)
   - Pest and disease data

## 🎓 User Guide

### How to Use Project Samarth

1. **Ask Questions Naturally**
   - Type your question in plain English
   - Be specific about location, crops, and time periods
   - Use comparison words like "compare", "vs", "between"

2. **View Results**
   - Read AI-generated analysis with citations
   - Explore interactive charts
   - Click data source links to verify information

3. **Explore Data**
   - Click the chart icon to see database statistics
   - Click the database icon to view all data sources
   - Check query history for previous analyses

### Sample Questions

- "What was the rice production in Tamil Nadu in 2023?"
- "Compare wheat yield between Punjab and UP"
- "Show rainfall trends in Kerala over last 10 years"
- "Which crops are most affected by rainfall changes?"
- "Top 5 rice-producing districts in India"

## 📝 Deployment Status

- **Status**: ✅ Active (Development)
- **Platform**: Cloudflare Pages (Ready for production)
- **Database**: D1 SQLite (Migrations applied, data seeded)
- **Last Updated**: 2025-10-31

## 📄 License

This project is built for educational and research purposes using public data from data.gov.in.

## 🙏 Acknowledgments

- **Data Sources**: data.gov.in (Government of India Open Data Platform)
- **Ministry of Agriculture & Farmers Welfare**: Agricultural statistics
- **India Meteorological Department (IMD)**: Climate data

---

**Built with ❤️ for India's Agricultural Development**
