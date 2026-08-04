# 🧠 Mental Health Predictive Operations Command Center

> An AI-powered Mental Health Operations Platform that streamlines patient management, clinical workflows, appointment scheduling, and predictive mental health analytics using modern full-stack technologies.

![Status](https://img.shields.io/badge/Status-Active-success)
![Sprint](https://img.shields.io/badge/Sprint-4A-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)
![Express](https://img.shields.io/badge/Backend-Express.js-000000)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)

---

# 📌 Overview

The **Mental Health Predictive Operations Command Center** is a production-ready full-stack healthcare platform designed to help hospitals and mental health centers efficiently manage patients, doctors, appointments, and clinical consultations.

The system follows a modular Clean Architecture and provides secure authentication, patient management, appointment scheduling, clinical documentation, consultation workflow management, and a scalable foundation for future AI-powered mental health prediction and analytics.

---

# ✨ Features

## ✅ Sprint 1 – Foundation

- Clean Architecture
- Feature-Based Backend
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
- Responsive CRUD Interface

### 👨‍⚕️ Doctor Management

- Register Doctor
- Update Doctor
- Doctor Availability
- Search Doctors
- Soft Delete
- Pagination

### 📅 Appointment Management

- Schedule Appointment
- Update Appointment
- Cancel Appointment
- Appointment Conflict Prevention
- Status Tracking
- Search & Pagination

---

## ✅ Sprint 4A – Clinical Consultation Module

### 🩺 Assessment Management

- Record Symptoms
- Record Diagnosis
- Record Severity
- Assessment Date
- Consultation Status Tracking

### 📝 Clinical Notes

- Doctor Observations
- Recommendations
- Consultation Notes
- Appointment-Based Documentation

### 📋 Care Plans

- Treatment Plan
- Therapy Recommendation
- Lifestyle Recommendation
- Care Status

### 💊 Prescription Management

- Medicine Name
- Dosage
- Frequency
- Duration
- Instructions
- Multiple Prescriptions Per Appointment

### 📅 Follow-up Management

- Follow-up Scheduling
- Follow-up Status
- Follow-up Reason
- Multiple Follow-up Records

### 🔄 Consultation Workflow

- Appointment-Centered Clinical Workflow
- Dynamic Patient & Doctor Resolution
- Business Rule Validation
- Consultation Status Progression

---

# 🏗️ System Architecture

```text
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
        │
        ▼
Clinical Consultation Workflow
```

---

# 🗂️ Project Structure

```text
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
│       └── followUps
│
├── frontend
│   └── src
│       ├── components
│       ├── context
│       ├── layouts
│       ├── pages
│       │
│       ├── Login.jsx
│       ├── Dashboard.jsx
│       ├── Patients.jsx
│       ├── Doctors.jsx
│       ├── Appointments.jsx
│       ├── Assessments.jsx
│       ├── ClinicalNotes.jsx
│       ├── CarePlans.jsx
│       ├── Prescriptions.jsx
│       └── FollowUps.jsx
│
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

---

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

# ⚙️ Environment Variables

## Backend `.env`

```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY

JWT_SECRET=YOUR_SECRET

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

## Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

# 📸 Application Screenshots

## 🔐 Login

![Login](image-5.png)

---

## 📊 Dashboard

![Dashboard](image.png)

---

## 👤 Patient Management

![Patients](image-2.png)

---

## 👨‍⚕️ Doctor Management

![Doctors](image-3.png)

---

## 📅 Appointment Management

![Appointments](image-4.png)

---

## 🩺 Assessment Management



![Assessment Management](image-6.png)


---

## 📝 Clinical Notes




![Clinical Notes](image-8.png)


---

## 📋 Care Plans




![Care Plans](image-11.png)


---

## 💊 Prescriptions




![Prescriptions](image-10.png)


---

## 📅 Follow-ups




![Follow-ups](image-12.png)


---

# 🛣️ Roadmap

| Sprint | Status |
|----------|---------|
| ✅ Sprint 1 | Foundation |
| ✅ Sprint 2 | Authentication |
| ✅ Sprint 3 | Database & CRUD |
| ✅ Sprint 4A | Clinical Consultation Module |
| 🚧 Sprint 4B | Clinical Workflow & Patient Timeline |
| 🚧 Sprint 5 | AI Prediction Engine |
| 🚧 Sprint 6 | Analytics & Reporting |
| 🚧 Sprint 7 | Deployment & Production |

---

# 📚 Learning Outcomes

During this project, I gained practical experience in:

- Designing scalable full-stack healthcare applications.
- Implementing Clean Architecture and Feature-Based project organization.
- Building secure REST APIs using Express.js.
- Implementing authentication using Supabase Auth and JWT.
- Designing relational databases with PostgreSQL.
- Developing responsive user interfaces with React, Vite, and Tailwind CSS.
- Creating reusable CRUD modules following software engineering best practices.
- Designing healthcare workflows for Patients, Doctors, Appointments, and Clinical Consultations.
- Implementing Appointment-Based Clinical Consultation Modules.
- Building Assessment, Clinical Notes, Care Plans, Prescriptions, and Follow-up Management systems.
- Implementing consultation workflow validation and business rules.
- Using Git and GitHub for professional version control and project collaboration.

---


# 📈 Current Project Statistics

| Metric | Value |
|---------|-------|
| 🏗️ Architecture | Feature-Based Clean Architecture |
| 🗄️ Database Tables | 9 |
| 🔐 Authentication | Supabase Auth + JWT |
| 🌐 REST API Endpoints | 35+ |
| ⚛️ Frontend Pages | 10+ |
| 📦 Backend Modules | 10+ |
| 🩺 Clinical Modules | 5 |
| 🚀 Current Sprint | Sprint 4A | 

---

# 🎯 Future Enhancements

- 🤖 AI Mental Health Prediction Engine
- 📊 Analytics Dashboard
- 📈 Mental Health Risk Scoring
- 🧠 Clinical Decision Support
- 📄 PDF Report Generation
- 📧 Email Notifications
- 📱 SMS Notifications
- 📂 Medical File Uploads
- 📜 Patient Timeline
- 📊 Consultation Workflow Dashboard
- 📅 Calendar Integration
- 🔔 Reminder System
- 👥 Role-Based Dashboards
- 📈 Predictive Analytics
- 📝 Audit Logs
- ☁️ Cloud Deployment

---

# 👨‍💻 Author

## Kushal Nadella

**Integrated M.Tech (Computer Science & Engineering)**

Passionate about building scalable AI-powered healthcare solutions using modern Full-Stack technologies.

**GitHub**

https://github.com/kushalNadella

**LinkedIn**

https://www.linkedin.com/in/kushalnadella/

---

# ⭐ Support

If you found this project useful, please consider giving it a **⭐ Star** on GitHub.

It motivates me to continue building and improving open-source healthcare and AI projects.

---

## 🚀 Project Status

**Current Version:** Sprint 4A Completed ✅

The project currently includes:

- ✅ Authentication
- ✅ Patient Management
- ✅ Doctor Management
- ✅ Appointment Management
- ✅ Clinical Consultation Workflow
- ✅ Assessments
- ✅ Clinical Notes
- ✅ Care Plans
- ✅ Prescriptions
- ✅ Follow-ups

**Next Milestone**

➡️ **Sprint 4B – Clinical Workflow & Patient Timeline**

The next sprint will focus on:

- Patient Timeline
- Consultation Summary
- Workflow Dashboard
- Unified Patient Profile
- Clinical Progress Tracking
- Visit History
- Timeline Visualization
- Workflow Analytics

---

**Built with ❤️ using React, Express.js, Supabase PostgreSQL, Tailwind CSS, and modern Full-Stack Development practices.**