-- Normalized MySQL Schema for Saurabh Tiwari Freelance Portfolio
-- Reference deployment blueprint for Spring Boot + Spring Data JPA + MySQL 8+

CREATE DATABASE IF NOT EXISTS saurabh_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE saurabh_portfolio;

CREATE TABLE IF NOT EXISTS admin_users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  role ENUM('OWNER') NOT NULL DEFAULT 'OWNER',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  id TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  availability_status ENUM(
    'Available for Freelance Projects',
    'Limited Availability',
    'Currently Booked'
  ) NOT NULL DEFAULT 'Available for Freelance Projects',
  availability_note VARCHAR(240) NOT NULL DEFAULT '',
  resume_url VARCHAR(300) NOT NULL DEFAULT '',
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  linkedin_url VARCHAR(300) NOT NULL DEFAULT '',
  github_url VARCHAR(300) NOT NULL DEFAULT '',
  whatsapp_number VARCHAR(20) NOT NULL DEFAULT '',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(120) NOT NULL,
  summary VARCHAR(400) NOT NULL,
  inquiry_value VARCHAR(100) NOT NULL,
  icon_key VARCHAR(40) NOT NULL DEFAULT 'layers',
  display_order INT UNSIGNED NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS service_deliverables (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  service_id BIGINT UNSIGNED NOT NULL,
  deliverable_text VARCHAR(240) NOT NULL,
  sort_order INT UNSIGNED NOT NULL DEFAULT 0,
  CONSTRAINT fk_deliverable_service
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS projects (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(120) NOT NULL,
  short_description VARCHAR(400) NOT NULL,
  full_description TEXT NOT NULL,
  status ENUM('Developing', 'Completed') NOT NULL DEFAULT 'Completed',
  category VARCHAR(80) NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  image_url VARCHAR(500) NOT NULL DEFAULT '',
  github_url VARCHAR(300) NOT NULL DEFAULT '',
  live_demo_url VARCHAR(300) NOT NULL DEFAULT '',
  display_order INT UNSIGNED NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS project_tech_stack (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  project_id BIGINT UNSIGNED NOT NULL,
  technology VARCHAR(80) NOT NULL,
  CONSTRAINT fk_tech_project
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS project_features (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  project_id BIGINT UNSIGNED NOT NULL,
  feature_text VARCHAR(240) NOT NULL,
  CONSTRAINT fk_feature_project
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS inquiries (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(160) NOT NULL,
  phone VARCHAR(30) NOT NULL DEFAULT '',
  company VARCHAR(120) NOT NULL DEFAULT '',
  service_required VARCHAR(100) NOT NULL,
  project_description TEXT NOT NULL,
  estimated_budget VARCHAR(60) NOT NULL,
  expected_timeline VARCHAR(100) NOT NULL DEFAULT '',
  additional_requirements TEXT,
  status ENUM('New', 'Reviewed', 'In Discussion', 'Accepted', 'Archived') NOT NULL DEFAULT 'New',
  admin_notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_inquiries_status (status),
  INDEX idx_inquiries_created_at (created_at)
);

CREATE TABLE IF NOT EXISTS testimonials (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  client_name VARCHAR(100) NOT NULL,
  client_role VARCHAR(120) NOT NULL DEFAULT '',
  company VARCHAR(120) NOT NULL DEFAULT '',
  quote TEXT NOT NULL,
  project_context VARCHAR(160) NOT NULL DEFAULT '',
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_testimonials_approved (approved)
);

CREATE TABLE IF NOT EXISTS analytics_events (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  event_type ENUM('page_view', 'inquiry_submit', 'resume_download', 'whatsapp_click') NOT NULL,
  path VARCHAR(160) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_analytics_event_type (event_type),
  INDEX idx_analytics_created_at (created_at)
);
