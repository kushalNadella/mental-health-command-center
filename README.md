# 🧠 Mental Health Predictive Operations Command Center

> An AI-powered Mental Health Operations Platform that streamlines patient management, clinical workflows, appointment scheduling, and predictive mental health analytics using modern full-stack technologies.

![Status](https://img.shields.io/badge/Status-Active-success)
![Sprint](https://img.shields.io/badge/Sprint-4B-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)
![Express](https://img.shields.io/badge/Backend-Express.js-000000)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)

---

# 📌 Overview

The **Mental Health Predictive Operations Command Center** is a full-stack healthcare platform designed to help hospitals and mental health centers efficiently manage patients, doctors, appointments, and clinical workflows.

The project follows a **feature-based modular architecture** using React, Express.js, and Supabase PostgreSQL. It provides secure authentication, clinical consultation management, workflow tracking, and prepares the platform for AI-powered mental health prediction and clinical decision support.

---
# 🚀 Project Highlights

- ✅ Feature-Based Clean Architecture
- ✅ JWT & Supabase Authentication
- ✅ Patient, Doctor & Appointment Management
- ✅ Clinical Consultation Workflow
- ✅ Patient Timeline & Workflow Dashboard
- ✅ Soft Delete & Audit Tracking
- ✅ Appointment Conflict Prevention
- ✅ Printable Consultation Reports
- 🚧 AI Prediction Engine (Upcoming)

---

# ✨ Features

## ✅ Sprint 1 – Foundation

- Clean Architecture
- Feature-Based Backend
- React + Vite Frontend
- Tailwind CSS
- Responsive Dashboard
- REST API Foundation
- Modular Routing

---

## ✅ Sprint 2 – Authentication

- Supabase Authentication
- JWT Authentication
- Protected Routes
- Session Persistence
- Login / Logout
- User Profile
- Secure REST APIs

---

## ✅ Sprint 3 – Database & CRUD

### 👤 Patient Management

- Register Patient
- Update Patient
- Search Patients
- Pagination
- Soft Delete

### 👨‍⚕️ Doctor Management

- Register Doctor
- Update Doctor
- Search Doctors
- Availability Status
- Soft Delete

### 📅 Appointment Management

- Create Appointment
- Update Appointment
- Cancel Appointment
- Appointment Conflict Prevention
- Status Tracking

---

## ✅ Sprint 4A – Clinical Consultation Module

## Assessments

| Method | Endpoint |
|---------|----------|
| GET | /api/assessments |
| POST | /api/assessments |
| PUT | /api/assessments/:id |
| DELETE | /api/assessments/:id |

---

## Clinical Notes

| Method | Endpoint |
|---------|----------|
| GET | /api/clinical-notes |
| POST | /api/clinical-notes |
| PUT | /api/clinical-notes/:id |
| DELETE | /api/clinical-notes/:id |

---

## Care Plans

| Method | Endpoint |
|---------|----------|
| GET | /api/care-plans |
| POST | /api/care-plans |
| PUT | /api/care-plans/:id |
| DELETE | /api/care-plans/:id |

---

## Prescriptions

| Method | Endpoint |
|---------|----------|
| GET | /api/prescriptions |
| POST | /api/prescriptions |
| PUT | /api/prescriptions/:id |
| DELETE | /api/prescriptions/:id |

---

## Follow-ups

| Method | Endpoint |
|---------|----------|
| GET | /api/follow-ups |
| POST | /api/follow-ups |
| PUT | /api/follow-ups/:id |
| DELETE | /api/follow-ups/:id |

---

## ✅ Sprint 4B – Clinical Workflow & Patient Timeline

### 📊 Workflow Dashboard

- Real-time Clinical Metrics
- Summary Cards
- Recent Clinical Activity
- Workflow Statistics

### 👤 Patient Profile

- Complete Patient Demographics
- Expandable Consultation History
- Linked Clinical Records

### 🕒 Patient Timeline

- Chronological Clinical Journey
- Event Timeline
- Status Badges
- Timeline Filters

### 📄 Consultation Summary

- Unified Clinical Report
- Browser Print Support
- Workflow Progress Tracker
- Printable Consultation Summary

---

# 🏗️ System Architecture

```
React + Vite Frontend
        │
        ▼
Express REST API
        │
        ▼
Authentication Layer
        │
        ▼
Business Logic Layer
        │
        ▼
Supabase PostgreSQL
        │
        ▼
Clinical Workflow Engine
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
│       │
│       ├── auth
│       ├── patients
│       ├── doctors
│       ├── appointments
│       ├── assessment
│       ├── clinicalNotes
│       ├── carePlans
│       ├── prescriptions
│       ├── followUps
│       └── workflow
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
- Assessments
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-ups

---

## Relationships

- One Patient → Many Appointments
- One Doctor → Many Appointments
- One Appointment → One Assessment
- One Appointment → Many Clinical Notes
- One Appointment → One Care Plan
- One Appointment → Many Prescriptions
- One Appointment → Many Follow-ups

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

---

## Patients

| Method | Endpoint |
|---------|----------|
| GET | /api/patients |
| POST | /api/patients |
| PUT | /api/patients/:id |
| DELETE | /api/patients/:id |

---

## Doctors

| Method | Endpoint |
|---------|----------|
| GET | /api/doctors |
| POST | /api/doctors |
| PUT | /api/doctors/:id |
| DELETE | /api/doctors/:id |

---

## Appointments

| Method | Endpoint |
|---------|----------|
| GET | /api/appointments |
| POST | /api/appointments |
| PUT | /api/appointments/:id |
| DELETE | /api/appointments/:id |  

## Workflow

| Method | Endpoint |
|---------|----------|
| GET | /api/workflow/dashboard |
| GET | /api/workflow/patient/:patientId |
| GET | /api/workflow/timeline/:patientId |
| GET | /api/workflow/summary/:appointmentId |
| GET | /api/workflow/progress/:appointmentId |

---

# ⚙️ Environment Variables

## Backend `.env`

```env
PORT=5000
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
JWT_SECRET=YOUR_SECRET
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

## Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

# 📸 Application Screenshots

## 🔐 Login

> ![Login](image-5.png)

---

## 📊 Dashboard

> ![Dashboard](image.png)

---

## 👤 Patient Management

> ![Patient Management](image-2.png)

---

## 👨‍⚕️ Doctor Management

> ![Doctor Management](image-3.png)

---

## 📅 Appointment Management

> ![Appointment Management](image-4.png)

---

## 🩺 Assessments

![Assessments](image-13.png)

---

## 📝 Clinical Notes

![Clinical Notes](image-14.png)

---

## 📋 Care Plans

![Care Plans](image-15.png)

---

## 💊 Prescriptions

![Prescriptions](image-16.png)

---

## 📅 Follow-ups

![Follow-ups](image-17.png)

---

## 📊 Workflow Dashboard

![Workflow Dashboard](image-18.png)

---

## 👤 Patient Profile

![Patient Profile](image-19.png)

---

## 🕒 Patient Timeline

![Patient Timeline](image-20.png)

---

## 📄 Consultation Summary

![Consultation Summary](image-21.png)

---

# 🛣️ Roadmap

## ✅ Sprint 1
Project Foundation

## ✅ Sprint 2
Authentication & Authorization

## ✅ Sprint 3
Database Design & CRUD Foundation

## ✅ Sprint 4A
Clinical Consultation Module

## ✅ Sprint 4B
Clinical Workflow & Patient Timeline

## 🚧 Sprint 5
AI Prediction Engine

## 🚧 Sprint 6
Analytics & Reporting

## 🚧 Sprint 7
Deployment, Security & Production

---

# 📚 Learning Outcomes

During this project, I gained practical experience in:

- Designing scalable full-stack healthcare applications.
- Building modular REST APIs using Express.js.
- Implementing secure authentication with Supabase Auth and JWT.
- Designing relational databases using PostgreSQL.
- Creating feature-based backend architecture.
- Developing responsive React applications using Vite and Tailwind CSS.
- Performing CRUD operations with validation and soft deletes.
- Preventing appointment scheduling conflicts through backend business rules.
- Aggregating data across multiple relational tables using JOIN queries.
- Building workflow dashboards and patient timeline visualizations.
- Developing printable consultation reports.
- Implementing workflow progress tracking.
- Using Git and GitHub for collaborative version control and deployment workflows.

---

# 🎯 Future Enhancements

- 🤖 AI Mental Health Risk Prediction
- 🧠 Clinical Decision Support using Generative AI
- 📈 Predictive Analytics Dashboard
- 📊 Mental Health Risk Scoring
- 📄 PDF Report Generation
- 📧 Email & SMS Notifications
- 🔔 Appointment Reminder System
- 📁 Medical File Uploads
- 🕓 Complete Patient Medical Timeline
- 👥 Role-Based Dashboards
- 📜 Audit Logs & Activity Tracking
- 📡 Real-Time Notifications
- ☁️ Cloud Deployment with CI/CD

---

# 👨‍💻 Author

**Kushal Nadella**

**GitHub**

https://github.com/kushalNadella

**LinkedIn**

https://www.linkedin.com/in/kushalnadella/

---

# ⭐ Support

If you found this project helpful, please consider giving this repository a **⭐ Star** on GitHub.

Your support motivates continued development and future AI-powered healthcare features.

---

## 📌 Current Project Status

| Sprint | Status |
|---------|--------|
| Sprint 1 – Foundation | ✅ Completed |
| Sprint 2 – Authentication | ✅ Completed |
| Sprint 3 – Database & CRUD | ✅ Completed |
| Sprint 4A – Clinical Consultation | ✅ Completed |
| Sprint 4B – Clinical Workflow | ✅ Completed |
| Sprint 5 – AI Prediction Engine | 🚧 In Progress |
| Sprint 6 – Analytics & Reporting | ⏳ Planned |
| Sprint 7 – Deployment & Production | ⏳ Planned |

---

> **Built with ❤️ using React, Vite, Express.js, Supabase PostgreSQL, Tailwind CSS, and modern Full-Stack Development practices.**