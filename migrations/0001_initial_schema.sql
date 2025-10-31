-- States Master Table
CREATE TABLE IF NOT EXISTS states (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  state_name TEXT UNIQUE NOT NULL,
  state_code TEXT UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Districts Master Table
CREATE TABLE IF NOT EXISTS districts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  district_name TEXT NOT NULL,
  state_id INTEGER NOT NULL,
  district_code TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (state_id) REFERENCES states(id),
  UNIQUE(district_name, state_id)
);

-- Crops Master Table
CREATE TABLE IF NOT EXISTS crops (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  crop_name TEXT UNIQUE NOT NULL,
  crop_category TEXT,
  crop_season TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Agricultural Production Data
CREATE TABLE IF NOT EXISTS agricultural_production (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  state_id INTEGER NOT NULL,
  district_id INTEGER,
  crop_id INTEGER NOT NULL,
  year INTEGER NOT NULL,
  season TEXT,
  area_hectares REAL,
  production_tonnes REAL,
  yield_kg_per_hectare REAL,
  dataset_id TEXT,
  source_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (state_id) REFERENCES states(id),
  FOREIGN KEY (district_id) REFERENCES districts(id),
  FOREIGN KEY (crop_id) REFERENCES crops(id)
);

-- Climate Data (Rainfall & Temperature)
CREATE TABLE IF NOT EXISTS climate_data (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  state_id INTEGER NOT NULL,
  district_id INTEGER,
  year INTEGER NOT NULL,
  month INTEGER,
  rainfall_mm REAL,
  min_temperature_celsius REAL,
  max_temperature_celsius REAL,
  avg_temperature_celsius REAL,
  humidity_percent REAL,
  dataset_id TEXT,
  source_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (state_id) REFERENCES states(id),
  FOREIGN KEY (district_id) REFERENCES districts(id)
);

-- Data Sources Registry
CREATE TABLE IF NOT EXISTS data_sources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dataset_id TEXT UNIQUE NOT NULL,
  dataset_name TEXT NOT NULL,
  source TEXT NOT NULL,
  source_url TEXT,
  last_updated DATE,
  access_date DATE,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Query History for Analytics
CREATE TABLE IF NOT EXISTS query_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_query TEXT NOT NULL,
  parsed_entities TEXT,
  sql_query TEXT,
  response_summary TEXT,
  execution_time_ms INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_agri_production_state_year ON agricultural_production(state_id, year);
CREATE INDEX IF NOT EXISTS idx_agri_production_crop_year ON agricultural_production(crop_id, year);
CREATE INDEX IF NOT EXISTS idx_agri_production_district_year ON agricultural_production(district_id, year);
CREATE INDEX IF NOT EXISTS idx_climate_data_state_year ON climate_data(state_id, year);
CREATE INDEX IF NOT EXISTS idx_climate_data_district_year ON climate_data(district_id, year);
CREATE INDEX IF NOT EXISTS idx_climate_data_year_month ON climate_data(year, month);
CREATE INDEX IF NOT EXISTS idx_districts_state_id ON districts(state_id);
