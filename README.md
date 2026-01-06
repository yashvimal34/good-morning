Good Morning MERN App 🌅

A simple MERN Stack project that displays a Good Morning page and stores user details (name, phone number, email) into a MongoDB database using a backend API.

This project demonstrates full-stack flow: React (Vite) → Express → MongoDB.

Tech Stack:

Frontend:

React JS (Vite)

JavaScript

CSS

Backend:

Node.js

Express.js

MongoDB

Mongoose

Project Structure:

GOOD_MORNING/
│
├── good_morning_page/        # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   └── GoodMorning.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── server/                   # Backend (Node + Express)
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json


Features

Good Morning UI with a form

Input fields for Name, Phone Number, and Email

Submit data to backend API

Store data in MongoDB

Clean MERN architecture

1. Clone the repository
git clone <repository-url>
cd GOOD_MORNING

Backend Setup (Server)
Step 1: Navigate to server folder
cd server

Step 2: Install dependencies
npm install

Step 3: Create .env file
MONGO_URI=URI
PORT=5000

Step 4: Start backend server
node server.js


Backend runs on:

http://localhost:5000

Frontend Setup (React + Vite)
Step 1: Navigate to frontend folder
cd good_morning_page

Step 2: Install dependencies
npm install

Step 3: Create .env file
VITE_API_URL=http://localhost:5000

Step 4: Start frontend
npm run dev


Frontend runs on:

http://localhost:5173


API Endpoint
Create User

POST

/api/user


Request Body

{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com"
}


Response

{
  "message": "Good Morning data saved successfully"
}

How It Works

User fills the Good Morning form

React sends a POST request to backend

Express API receives the data

Mongoose stores data in MongoDB

Response is sent back to frontend
