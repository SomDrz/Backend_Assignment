-- Simple example schema (not strictly required for the endpoints)
CREATE DATABASE IF NOT EXISTS currency_db;
USE currency_db;
CREATE TABLE IF NOT EXISTS quotes_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  source VARCHAR(255),
  currency CHAR(3),
  buy_price DECIMAL(18,6),
  sell_price DECIMAL(18,6),
  fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
