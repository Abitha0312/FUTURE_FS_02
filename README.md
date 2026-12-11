
# LeadFlow - Client Lead Management System

LeadFlow is a web-based CRM application developed as part of the Future Interns Full Stack Web Development Internship - Task 2.

It helps administrators manage client leads, track their status, maintain notes, and schedule follow-up dates through a simple dashboard.

## Features

- Admin login authentication
- Dashboard with lead statistics
- Add new client leads
- View and manage leads
- Update lead status (New, Contacted, Converted)
- Add client notes
- Schedule follow-up dates
- Search leads by name or email
- Delete leads
- Store lead information in MongoDB

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

FUTURE_FS_02/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md

## Installation and Setup

### 1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Install Backend Dependencies

cd backend

npm install

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add the following variables:

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

ADMIN_USERNAME=your_admin_username

ADMIN_PASSWORD=your_bcrypt_password_hash

Replace the values with your own configuration. Never upload your actual `.env` file to GitHub.

### 4. Start the Backend

In the backend terminal, run:

npm run dev

The backend runs on:

http://localhost:5000

### 5. Run the Frontend

Open `frontend/index.html` using the VS Code Live Server extension.

## Application API

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Admin login |
| GET | /api/leads | Get all leads |
| POST | /api/leads | Add a new lead |
| PATCH | /api/leads/:id/status | Update lead status |
| DELETE | /api/leads/:id | Delete a lead |

All lead-management endpoints require a valid admin JWT.

## Database

MongoDB is used to store client lead information, including:

- Name
- Email
- Phone
- Source
- Status
- Notes
- Follow-up Date

## Project Objective

The objective of this project is to develop a simple and effective CRM application that helps manage client information and track potential business opportunities.

## Internship

Developed as part of the Future Interns Full Stack Web Development Internship - Task 2.
