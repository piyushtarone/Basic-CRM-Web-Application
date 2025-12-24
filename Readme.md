## Basic CRM Web Application

# Project Overview

This project is a Basic CRM (Customer Relationship Management) web application designed to manage leads efficiently.
It allows users to add new leads, update their status, and export lead data into Excel format for reporting and analysis.

The project focuses on full-stack fundamentals, clean API design, and real-world features commonly used in CRM systems.

# Tech Stack

I. Frontend

1.Vite + React
2.TypeScript
3.CSS (Custom styling)
4.Axios (API communication)

II. Backend

1.Node.js
2.Express.js
3.MongoDB (Mongoose)
4.Utilities & Tools
5.Excel Export (xlsx)
6.dotenv (Environment variables)
7.CORS
8.PM2 (for production readiness – optional)

# Features

1. User Authentication (Login)
2. Add New Leads
3. View All Leads
4. Update Lead Status
5. Export Leads to Excel
6. Clean and responsive dashboard UI
7. REST API based architecture

# Backend Setup:

1. cd backend
2. npm install

3. .env:
PORT=5000
MONGO_URI=your_mongodb_connection_string

4. npm start

# Frontend Setup (Vite + React)

1. cd vite-project
2. npm install
3. npm run dev