CREATE DATABASE railway_reservation;
USE railway_reservation;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

-- Tickets Table
CREATE TABLE tickets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    train_name VARCHAR(100),
    journey_date DATE,
    source VARCHAR(100),
    destination VARCHAR(100),
    seat_number VARCHAR(10),
    status VARCHAR(20) DEFAULT 'Booked',
    FOREIGN KEY (user_id) REFERENCES users(id)
);
