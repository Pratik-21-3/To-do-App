# Collaborative To-Do List API

## Project Overview

The Collaborative To-Do List API is a backend application developed using Node.js, Express.js, and MongoDB. It allows users to create, view, update, and delete task records through REST API endpoints.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS
- Postman

## Prerequisites

Before running the application, install:

- Node.js and npm
- MongoDB or a MongoDB Atlas account
- Postman

## Installation and Setup

### 1. Install Dependencies

Open the terminal inside the server directory and run:

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file inside the server directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your actual MongoDB connection string.

For a local MongoDB database, you can use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/collaborative_todo
```

For MongoDB Atlas, use the connection string provided by your Atlas database.

### 3. Run the Application

Start the server using:

```bash
node index.js
```

When the connection is successful, the terminal should display:

```text
MongoDB connected
Server running at http://localhost:5000
```

## API Endpoints

**POST /api/tasks** – Creates a new task.

**GET /api/tasks** – Retrieves all tasks.

**GET /api/tasks/:id** – Retrieves a specific task.

**PUT /api/tasks/:id** – Updates an existing task.

**DELETE /api/tasks/:id** – Deletes a task.

## API Testing

The API endpoints can be tested using Postman. The exported Postman collection contains sample requests for all five endpoints.

For requests that require a task ID, use a valid ID from an existing task.

## Project Structure

```text
server/
├── config/
│   └── db.js
├── model/
│   └── task.js
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Author

**Pratik Bhandari**

Developed as part of a REST API development assignment.