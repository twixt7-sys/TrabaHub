-- TrabaHub MVP — MySQL 8+ / utf8mb4
CREATE DATABASE IF NOT EXISTS trabahub_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE trabahub_db;

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  birthdate DATE NOT NULL,
  gender VARCHAR(50) NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NULL,
  home_address TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS industries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  industry_name VARCHAR(255) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS employment_types (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employment_type VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  job_title VARCHAR(255) NOT NULL,
  employer_name VARCHAR(255) NOT NULL,
  salary_range VARCHAR(100) NULL,
  vacancies INT NOT NULL DEFAULT 1,
  location VARCHAR(255) NOT NULL,
  industry_id INT NOT NULL,
  employment_type_id INT NOT NULL,
  job_description TEXT NOT NULL,
  qualifications TEXT NOT NULL,
  requirements TEXT NOT NULL,
  application_instructions TEXT NOT NULL,
  contact_email VARCHAR(255) NULL,
  contact_phone VARCHAR(100) NULL,
  contact_location TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_jobs_industry FOREIGN KEY (industry_id) REFERENCES industries(id),
  CONSTRAINT fk_jobs_employment FOREIGN KEY (employment_type_id) REFERENCES employment_types(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS announcement_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_name VARCHAR(255) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  date_published DATE NOT NULL,
  event_date DATE NULL,
  location VARCHAR(255) NULL,
  caption TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_announcements_category FOREIGN KEY (category_id) REFERENCES announcement_categories(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  reset_code VARCHAR(20) NOT NULL,
  expires_at DATETIME NOT NULL,
  CONSTRAINT fk_reset_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_jobs_industry ON jobs(industry_id);
CREATE INDEX idx_jobs_employment ON jobs(employment_type_id);
CREATE INDEX idx_announcements_category ON announcements(category_id);
CREATE INDEX idx_reset_user ON password_reset_tokens(user_id);
