-- Insert States
INSERT OR IGNORE INTO states (state_name, state_code) VALUES 
  ('Tamil Nadu', 'TN'),
  ('Kerala', 'KL'),
  ('Maharashtra', 'MH'),
  ('Odisha', 'OD'),
  ('Punjab', 'PB'),
  ('Uttar Pradesh', 'UP'),
  ('West Bengal', 'WB'),
  ('Karnataka', 'KA'),
  ('Andhra Pradesh', 'AP'),
  ('Telangana', 'TG');

-- Insert Districts (sample districts for key states)
INSERT OR IGNORE INTO districts (district_name, state_id) VALUES 
  -- Tamil Nadu
  ('Chennai', (SELECT id FROM states WHERE state_code = 'TN')),
  ('Coimbatore', (SELECT id FROM states WHERE state_code = 'TN')),
  ('Madurai', (SELECT id FROM states WHERE state_code = 'TN')),
  ('Tiruchirappalli', (SELECT id FROM states WHERE state_code = 'TN')),
  ('Thanjavur', (SELECT id FROM states WHERE state_code = 'TN')),
  -- Kerala
  ('Thiruvananthapuram', (SELECT id FROM states WHERE state_code = 'KL')),
  ('Kochi', (SELECT id FROM states WHERE state_code = 'KL')),
  ('Kozhikode', (SELECT id FROM states WHERE state_code = 'KL')),
  ('Thrissur', (SELECT id FROM states WHERE state_code = 'KL')),
  ('Alappuzha', (SELECT id FROM states WHERE state_code = 'KL')),
  -- Maharashtra
  ('Mumbai', (SELECT id FROM states WHERE state_code = 'MH')),
  ('Pune', (SELECT id FROM states WHERE state_code = 'MH')),
  ('Nashik', (SELECT id FROM states WHERE state_code = 'MH')),
  ('Ahmednagar', (SELECT id FROM states WHERE state_code = 'MH')),
  ('Solapur', (SELECT id FROM states WHERE state_code = 'MH')),
  -- Odisha
  ('Bhubaneswar', (SELECT id FROM states WHERE state_code = 'OD')),
  ('Cuttack', (SELECT id FROM states WHERE state_code = 'OD')),
  ('Puri', (SELECT id FROM states WHERE state_code = 'OD')),
  ('Ganjam', (SELECT id FROM states WHERE state_code = 'OD')),
  ('Balasore', (SELECT id FROM states WHERE state_code = 'OD'));

-- Insert Crops
INSERT OR IGNORE INTO crops (crop_name, crop_category, crop_season) VALUES 
  ('Rice', 'Food Grain', 'Kharif'),
  ('Wheat', 'Food Grain', 'Rabi'),
  ('Sugarcane', 'Cash Crop', 'Annual'),
  ('Cotton', 'Cash Crop', 'Kharif'),
  ('Jowar', 'Food Grain', 'Kharif'),
  ('Bajra', 'Food Grain', 'Kharif'),
  ('Maize', 'Food Grain', 'Kharif'),
  ('Groundnut', 'Oilseed', 'Kharif'),
  ('Soybean', 'Oilseed', 'Kharif'),
  ('Tea', 'Plantation', 'Annual'),
  ('Coffee', 'Plantation', 'Annual'),
  ('Coconut', 'Plantation', 'Annual');

-- Insert Data Sources
INSERT OR IGNORE INTO data_sources (dataset_id, dataset_name, source, source_url, last_updated, access_date, description) VALUES 
  ('agri-prod-2024', 'Agricultural Production Statistics', 'data.gov.in - Ministry of Agriculture', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics', '2024-01-15', '2025-10-31', 'Comprehensive crop production data by state, district, and year'),
  ('imd-rainfall-2024', 'IMD Annual Rainfall Data', 'data.gov.in - India Meteorological Department', 'https://data.gov.in/catalog/rainfall-statistics', '2024-06-30', '2025-10-31', 'State and district-wise rainfall statistics from IMD'),
  ('imd-temp-2024', 'IMD Temperature Data', 'data.gov.in - India Meteorological Department', 'https://data.gov.in/catalog/temperature-data', '2024-06-30', '2025-10-31', 'Monthly temperature records across India');

-- Insert Sample Agricultural Production Data (2019-2024)
-- Tamil Nadu - Rice Production
INSERT INTO agricultural_production (state_id, district_id, crop_id, year, season, area_hectares, production_tonnes, yield_kg_per_hectare, dataset_id, source_url) VALUES
  ((SELECT id FROM states WHERE state_code = 'TN'), (SELECT id FROM districts WHERE district_name = 'Thanjavur'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2019, 'Kharif', 145000, 580000, 4000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), (SELECT id FROM districts WHERE district_name = 'Thanjavur'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2020, 'Kharif', 147000, 595000, 4048, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), (SELECT id FROM districts WHERE district_name = 'Thanjavur'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2021, 'Kharif', 148500, 608000, 4094, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), (SELECT id FROM districts WHERE district_name = 'Thanjavur'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2022, 'Kharif', 142000, 568000, 4000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), (SELECT id FROM districts WHERE district_name = 'Thanjavur'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2023, 'Kharif', 149000, 620000, 4161, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), (SELECT id FROM districts WHERE district_name = 'Thanjavur'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2024, 'Kharif', 150000, 630000, 4200, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics');

-- Kerala - Rice Production
INSERT INTO agricultural_production (state_id, district_id, crop_id, year, season, area_hectares, production_tonnes, yield_kg_per_hectare, dataset_id, source_url) VALUES
  ((SELECT id FROM states WHERE state_code = 'KL'), (SELECT id FROM districts WHERE district_name = 'Alappuzha'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2019, 'Kharif', 32000, 96000, 3000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), (SELECT id FROM districts WHERE district_name = 'Alappuzha'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2020, 'Kharif', 33000, 102000, 3091, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), (SELECT id FROM districts WHERE district_name = 'Alappuzha'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2021, 'Kharif', 33500, 104500, 3119, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), (SELECT id FROM districts WHERE district_name = 'Alappuzha'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2022, 'Kharif', 31500, 91350, 2900, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), (SELECT id FROM districts WHERE district_name = 'Alappuzha'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2023, 'Kharif', 34000, 108800, 3200, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), (SELECT id FROM districts WHERE district_name = 'Alappuzha'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2024, 'Kharif', 34500, 113850, 3300, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics');

-- Maharashtra - Sugarcane Production
INSERT INTO agricultural_production (state_id, district_id, crop_id, year, season, area_hectares, production_tonnes, yield_kg_per_hectare, dataset_id, source_url) VALUES
  ((SELECT id FROM states WHERE state_code = 'MH'), (SELECT id FROM districts WHERE district_name = 'Ahmednagar'), (SELECT id FROM crops WHERE crop_name = 'Sugarcane'), 2019, 'Annual', 85000, 7225000, 85000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'MH'), (SELECT id FROM districts WHERE district_name = 'Ahmednagar'), (SELECT id FROM crops WHERE crop_name = 'Sugarcane'), 2020, 'Annual', 87000, 7569000, 87000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'MH'), (SELECT id FROM districts WHERE district_name = 'Ahmednagar'), (SELECT id FROM crops WHERE crop_name = 'Sugarcane'), 2021, 'Annual', 88000, 7744000, 88000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'MH'), (SELECT id FROM districts WHERE district_name = 'Ahmednagar'), (SELECT id FROM crops WHERE crop_name = 'Sugarcane'), 2022, 'Annual', 83000, 7053000, 85000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'MH'), (SELECT id FROM districts WHERE district_name = 'Ahmednagar'), (SELECT id FROM crops WHERE crop_name = 'Sugarcane'), 2023, 'Annual', 90000, 8190000, 91000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'MH'), (SELECT id FROM districts WHERE district_name = 'Solapur'), (SELECT id FROM crops WHERE crop_name = 'Sugarcane'), 2023, 'Annual', 78000, 7098000, 91000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics');

-- Odisha - Rice Production
INSERT INTO agricultural_production (state_id, district_id, crop_id, year, season, area_hectares, production_tonnes, yield_kg_per_hectare, dataset_id, source_url) VALUES
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2014, 'Kharif', 120000, 360000, 3000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2015, 'Kharif', 122000, 372200, 3051, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2016, 'Kharif', 124000, 384400, 3100, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2017, 'Kharif', 118000, 343400, 2910, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2018, 'Kharif', 125000, 400000, 3200, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2019, 'Kharif', 127000, 416100, 3277, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2020, 'Kharif', 128000, 422400, 3300, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2021, 'Kharif', 130000, 429000, 3300, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2022, 'Kharif', 126000, 378000, 3000, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), (SELECT id FROM districts WHERE district_name = 'Puri'), (SELECT id FROM crops WHERE crop_name = 'Rice'), 2023, 'Kharif', 132000, 440880, 3340, 'agri-prod-2024', 'https://data.gov.in/catalog/district-wise-season-wise-crop-production-statistics');

-- Insert Sample Climate Data (Rainfall) for Tamil Nadu (2019-2024)
INSERT INTO climate_data (state_id, year, month, rainfall_mm, dataset_id, source_url) VALUES
  -- Tamil Nadu 2019
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 1, 15.5, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 6, 48.2, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 7, 112.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 8, 145.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 9, 198.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 10, 310.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2019, 11, 265.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Tamil Nadu 2020
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 1, 12.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 6, 52.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 7, 125.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 8, 152.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 9, 205.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 10, 298.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2020, 11, 245.2, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Tamil Nadu 2021
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 1, 18.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 6, 45.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 7, 118.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 8, 148.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 9, 215.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 10, 325.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2021, 11, 278.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Tamil Nadu 2022
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 1, 8.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 6, 38.5, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 7, 95.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 8, 132.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 9, 178.5, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 10, 285.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2022, 11, 235.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Tamil Nadu 2023
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 1, 22.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 6, 58.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 7, 135.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 8, 168.2, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 9, 225.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 10, 342.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'TN'), 2023, 11, 295.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics');

-- Insert Sample Climate Data (Rainfall) for Kerala (2019-2024)
INSERT INTO climate_data (state_id, year, month, rainfall_mm, dataset_id, source_url) VALUES
  -- Kerala 2019
  ((SELECT id FROM states WHERE state_code = 'KL'), 2019, 6, 685.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2019, 7, 745.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2019, 8, 398.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2019, 9, 285.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2019, 10, 348.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Kerala 2020
  ((SELECT id FROM states WHERE state_code = 'KL'), 2020, 6, 725.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2020, 7, 782.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2020, 8, 425.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2020, 9, 298.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2020, 10, 365.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Kerala 2021
  ((SELECT id FROM states WHERE state_code = 'KL'), 2021, 6, 698.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2021, 7, 765.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2021, 8, 412.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2021, 9, 305.2, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2021, 10, 372.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Kerala 2022
  ((SELECT id FROM states WHERE state_code = 'KL'), 2022, 6, 645.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2022, 7, 712.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2022, 8, 385.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2022, 9, 268.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2022, 10, 328.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  -- Kerala 2023
  ((SELECT id FROM states WHERE state_code = 'KL'), 2023, 6, 758.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2023, 7, 825.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2023, 8, 445.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2023, 9, 325.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'KL'), 2023, 10, 395.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics');

-- Insert Sample Climate Data (Rainfall) for Odisha (2014-2023)
INSERT INTO climate_data (state_id, year, month, rainfall_mm, dataset_id, source_url) VALUES
  -- Odisha monsoon months (June-September) for years 2014-2023
  ((SELECT id FROM states WHERE state_code = 'OD'), 2014, 6, 245.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2014, 7, 385.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2014, 8, 342.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2014, 9, 268.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2015, 6, 258.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2015, 7, 398.5, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2015, 8, 355.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2015, 9, 278.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2016, 6, 265.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2016, 7, 412.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2016, 8, 368.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2016, 9, 285.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2017, 6, 198.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2017, 7, 325.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2017, 8, 285.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2017, 9, 235.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2018, 6, 278.5, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2018, 7, 425.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2018, 8, 382.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2018, 9, 298.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2019, 6, 285.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2019, 7, 438.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2019, 8, 395.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2019, 9, 305.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2020, 6, 292.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2020, 7, 445.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2020, 8, 402.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2020, 9, 315.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2021, 6, 298.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2021, 7, 452.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2021, 8, 408.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2021, 9, 325.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2022, 6, 235.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2022, 7, 368.4, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2022, 8, 325.6, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2022, 9, 268.9, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2023, 6, 305.8, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2023, 7, 465.3, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2023, 8, 418.7, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics'),
  ((SELECT id FROM states WHERE state_code = 'OD'), 2023, 9, 338.5, 'imd-rainfall-2024', 'https://data.gov.in/catalog/rainfall-statistics');
