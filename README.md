# 🧠 Mental Health Predictive Operations Command Center

> An AI-powered Mental Health Operations Platform that streamlines patient management, clinical workflows, appointment scheduling, and predictive mental health analytics using modern full-stack technologies.

![Status](https://img.shields.io/badge/Status-Active-success)
![Sprint](https://img.shields.io/badge/Sprint-3-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)
![Express](https://img.shields.io/badge/Backend-Express.js-000000)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)

---

# 📌 Overview

The **Mental Health Predictive Operations Command Center** is a full-stack healthcare platform designed to help hospitals and mental health centers efficiently manage patients, doctors, appointments, and clinical workflows.

The long-term vision of the project is to integrate Artificial Intelligence for mental health risk prediction, clinical decision support, and operational analytics while maintaining a secure, scalable, and modular architecture.

---

# ✨ Features

## ✅ Sprint 1 – Foundation
- Clean Architecture
- Feature-based Backend
- React + Vite Frontend
- Tailwind CSS UI
- Responsive Dashboard
- Health Check API
- Modular Routing

---

## ✅ Sprint 2 – Authentication

- Supabase Authentication
- JWT Session Management
- Protected Routes
- Session Persistence
- Login / Logout
- User Profile
- Secure API Access

---

## ✅ Sprint 3 – Database & CRUD

### 👤 Patient Management
- Register Patient
- Update Patient
- Search Patients
- Soft Delete
- Pagination

### 👨‍⚕️ Doctor Management
- Register Doctor
- Availability Status
- Search Doctors
- Update Doctor
- Soft Delete

### 📅 Appointment Management
- Create Appointment
- Update Appointment
- Cancel Appointment
- Appointment Conflict Prevention
- Status Tracking
- Clinical Notes

---

# 🏗️ System Architecture

```
Frontend (React + Vite)
        │
        ▼
Express REST API
        │
        ▼
Supabase PostgreSQL
        │
        ▼
Authentication + Database
```

---

# 🗂️ Project Structure

```
mental-health-command-center
│
├── backend
│   ├── schema.sql
│   ├── seed.sql
│   └── src
│       ├── config
│       ├── modules
│       │   ├── auth
│       │   ├── patients
│       │   ├── doctors
│       │   └── appointments
│       └── shared
│
├── frontend
│   └── src
│       ├── components
│       ├── context
│       ├── layouts
│       ├── pages
│       ├── routes
│       └── services
│
└── README.md
```

---

# 🗄️ Database Design

## Tables

- Users
- Patients
- Doctors
- Appointments

## Relationships

- One Patient → Many Appointments
- One Doctor → Many Appointments
- One Manager → Many Appointments
- Patient ↔ Doctor (through Appointments)

---

# 🛠️ Tech Stack

## Frontend

- React 18
- Vite
- Tailwind CSS
- React Router
- Axios

## Backend

- Node.js
- Express.js

## Database

- Supabase PostgreSQL

## Authentication

- Supabase Auth
- JWT

## Version Control

- Git
- GitHub

---

# 🔐 Security Features

- JWT Authentication
- Protected Routes
- Supabase Authentication
- Input Validation
- Soft Delete
- Secure REST APIs

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/kushalNadella/mental-health-command-center.git
```

## Backend

```bash
cd backend
npm install
npm run dev
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---
# 🌐 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/login |
| POST | /api/auth/logout |
| GET | /api/auth/me |

## Patients

| Method | Endpoint |
|---------|----------|
| GET | /api/patients |
| POST | /api/patients |
| PUT | /api/patients/:id |
| DELETE | /api/patients/:id |

## Doctors

| Method | Endpoint |
|---------|----------|
| GET | /api/doctors |
| POST | /api/doctors |
| PUT | /api/doctors/:id |
| DELETE | /api/doctors/:id |

## Appointments

| Method | Endpoint |
|---------|----------|
| GET | /api/appointments |
| POST | /api/appointments |
| PUT | /api/appointments/:id |
| DELETE | /api/appointments/:id |  

---

# ⚙️ Environment Variables

Backend `.env`

```env
PORT=5000
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
JWT_SECRET=YOUR_SECRET
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

# 📸 Application Screenshots

## Login

> *(![login](image-5.png))*


## Dashboard

> ![Dashboard](image.png)


## Patient Management

> ![Patient Management](image-2.png)

## Doctor Management

> ![Doctor Management](image-3.png)

## Appointment Management

> ![Appointment Management](image-4.png)

---

# 🛣️ Roadmap

## ✅ Sprint 1
Project Foundation

## ✅ Sprint 2
Authentication

## ✅ Sprint 3
Database & CRUD

## 🚧 Sprint 4
Clinical Workflow

## 🚧 Sprint 5
AI Prediction Engine

## 🚧 Sprint 6
Analytics & Reporting

## 🚧 Sprint 7
Deployment & Production

---

# 📚 Learning Outcomes

During this project, I gained practical experience in:

- Designing scalable full-stack applications.
- Building REST APIs with Express.js.
- Implementing authentication with Supabase Auth and JWT.
- Designing relational databases with PostgreSQL.
- Creating modular backend architecture.
- Developing responsive React applications.
- Performing CRUD operations with validation.
- Using Git and GitHub for version control.

---

# 🎯 Future Enhancements

- AI Mental Health Prediction
- Clinical Risk Scoring
- Dashboard Analytics
- Report Generation
- Notification System
- Email Alerts
- File Uploads
- Patient History Timeline
- Role-Based Dashboards
- Audit Logs

---

# 👨‍💻 Author

**Kushal Nadella**

- GitHub: https://github.com/kushalNadella
- LinkedIn:https://www.linkedin.com/in/kushalnadella/

---

# ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub.