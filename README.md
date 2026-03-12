# MEAN Stack Application

This project is a MEAN (MongoDB, Express.js, Angular, Node.js) stack application. It consists of a backend built with Node.js and Express.js, and a frontend built with Angular.

## Prerequisites

Ensure you have the following installed on your system:
- Node.js (v16 or higher)
- npm (Node Package Manager)
- Angular CLI
- MongoDB

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```
   The backend server will run on `http://localhost:3000` by default.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the Angular development server:
   ```bash
   ng serve
   ```
   The frontend application will run on `http://localhost:4200` by default.

## Running the Application

1. Ensure MongoDB is running locally or update the database configuration in `backend/config/db.js`.
2. Start the backend server as described above.
3. Start the frontend server as described above.
4. Open your browser and navigate to `http://localhost:4200` to access the application.

## Folder Structure

- `backend/`: Contains the backend code (Node.js and Express.js).
- `frontend/`: Contains the frontend code (Angular).

## License

This project is licensed under the MIT License.