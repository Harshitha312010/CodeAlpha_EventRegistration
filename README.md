# Event Registration System

This project is a backend API for managing events and registrations using Node.js, Express.js, and MongoDB.

## Features
- Create new events
- View all events
- Register users for events
- View all registrations
- MongoDB database integration

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## API Endpoints

### Create Event
POST /api/events

### Get All Events
GET /api/events

### Register for Event
POST /api/register

### Get All Registrations
GET /api/registrations

## How to Run

1. Install dependencies

npm install

2. Start the server

npx nodemon server.js

Server runs on:

http://localhost:5000