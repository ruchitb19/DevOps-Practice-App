# DevOps Practice App

A simple full-stack monolithic web application built for DevOps practice, featuring Node.js, Express, Vanilla JS, Tailwind CSS, Docker, and Nginx.

## Features

- **Frontend**: HTML5, Tailwind CSS (via CDN), and Vanilla JavaScript.
- **Backend**: Node.js and Express.js REST API.
- **Reverse Proxy**: Nginx acting as a reverse proxy.
- **Containerization**: Docker and Docker Compose setup for multi-container orchestration.

## Prerequisites

- [Node.js](https://nodejs.org/en/) (v14 or higher) - for local development.
- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) - for containerized execution.

## How to Run Locally (Without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the server:**
   ```bash
   npm start
   ```
   *For development with auto-reload, you can use `npm run dev`.*

3. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`.

## How to Run with Docker

This project includes a `docker-compose.yml` file that spins up both the Node.js application and an NGINX reverse proxy. 

1. **Build and start the containers:**
   ```bash
   docker-compose up --build -d
   ```
2. **Access the application:**
   Open your browser and navigate to `http://localhost:80` (or simply `http://localhost`). NGINX will automatically reverse-proxy requests to the internal Node.js container.

3. **Stop the containers:**
   ```bash
   docker-compose down
   ```

## Application Structure

- `src/server.js`: The entry point for the Express server.
- `src/public/`: Contains the frontend HTML and JS files.
- `Dockerfile`: Defines the Node.js application container image.
- `docker-compose.yml`: Orchestrates the Node.js app and the Nginx reverse proxy.
- `nginx.conf`: Nginx configuration for routing requests.

## API Endpoints

- `GET /health` - Returns the health status of the application.
- `GET /api/submissions` - Retrieves all form submissions (stored in-memory).
- `POST /api/submit` - Submits a new name and message via the contact form.

## Notes
- The database is currently in-memory, meaning all submissions will be lost upon restarting the server.
