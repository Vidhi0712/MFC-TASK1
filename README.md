# 🎯 Hiring Pipeline API

RESTful API for managing candidate hiring journey with role-based access control.

## 🚀 Features
- JWT Authentication
- Role-Based Access (Recruiter/Candidate)
- Candidate CRUD Operations
- Pipeline: APPLIED → SCREENING → INTERVIEW → HIRED/REJECTED

## 🛠️ Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt

## 🔑 API Endpoints
- Auth
- POST /api/auth/register - Register user
- POST /api/auth/login - Login
- Candidates (Recruiter only)
- POST /api/candidates - Create
- GET /api/candidates - Get all
- GET /api/candidates/:id - Get one
- PUT /api/candidates/:id - Update
- DELETE /api/candidates/:id - Delete
- PATCH /api/candidates/:id/next - Move stage

## Candidate
GET /api/candidates/me/status - View own status

## 🔐 Roles
- Recruiter: Full access
- Candidate: View own status only

## 📊 Pipeline

- APPLIED → SCREENING → INTERVIEW → HIRED/REJECTED
