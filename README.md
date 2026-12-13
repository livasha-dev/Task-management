# Task Management System

## Project Overview
A REST API-based Task Management System developed using Node.js, Express.js, MongoDB and Mongoose.

This application allows users to create, view, update, delete, search and filter tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- dotenv
- Nodemon

## Features
- Create new tasks
- View all tasks
- View individual tasks
- Update tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by date
- View task statistics
- Input validation and error handling

## Installation

1. Clone the repository.
2. Install dependencies:

`npm install`

3. Create a `.env` file:

`PORT=5000`

`MONGO_URI=mongodb://127.0.0.1:27017/task_management`

4. Start the application:

`npm run dev`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Server status |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get single task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Task statistics |

## AI Assistance
AI tools were used for guidance, code explanations, debugging and project development. All code was reviewed and tested by the learner.

## Author
Livasha
