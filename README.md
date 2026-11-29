
# User Management REST API

A simple REST API built with Node.js, Express.js, and MongoDB.
This project performs basic CRUD operations to manage user data.

## Features

- Create a new user
- Create multiple users
- Get all users
- Get a single user by ID
- Update user details using PUT
- Partially update user details using PATCH
- Delete a user
- Input validation and error handling
- MongoDB database integration

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

```text
backend/
├── src/
│   ├── controllers/
│   │   └── userController.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── app.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Pranab-Kumar-Panda/Backend_.git
```

2. Go to the project directory:

```bash
cd backend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
node server.js
```

## API Endpoints

Base URL: `http://localhost:3000/api/users`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all users |
| GET | `/:id` | Get a user by ID |
| POST | `/` | Create user(s) |
| PUT | `/:id` | Replace user details |
| PATCH | `/:id` | Update selected fields |
| DELETE | `/:id` | Delete a user |

## Notes

This project was built as a backend learning project to understand REST APIs, CRUD operations, MVC architecture, and MongoDB integration.
