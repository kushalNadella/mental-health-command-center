# 🧠 Mental Health Predictive Operations Command Center

> An AI-powered Mental Health Operations Platform that streamlines patient management, clinical workflows, appointment scheduling, AI-powered appointment no-show prediction, and operational intelligence using Machine Learning and Google Gemini AI.

![Status](https://img.shields.io/badge/Status-Active-success)
![Sprint](https://img.shields.io/badge/Sprint-5B-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)
![Express](https://img.shields.io/badge/Backend-Express.js-000000)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)
![Python](https://img.shields.io/badge/ML-Python-blue)
![RandomForest](https://img.shields.io/badge/Model-Random%20Forest-success)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-orange)

---

# 📌 Overview

The **Mental Health Predictive Operations Command Center** is a production-ready healthcare platform designed to improve operational efficiency for hospitals and mental health organizations.

The application enables healthcare professionals to manage patients, doctors, appointments, clinical consultations, workflow tracking, AI-powered appointment no-show prediction, and operational analytics from a unified dashboard.

The project follows a **Feature-Based Modular Architecture** using **React, Express.js, Supabase PostgreSQL, Python Machine Learning, and Google Gemini AI**.

Sprint **5A** introduced the AI Prediction Engine powered by a **Random Forest Classifier** trained on a real-world healthcare appointment dataset.

Sprint **5B** extends the platform with **AI Analytics & Operational Intelligence**, transforming prediction history into executive dashboards, risk analytics, printable reports, trend analysis, and AI-generated operational recommendations.

---

# 🚀 Project Highlights

- ✅ Feature-Based Clean Architecture
- ✅ React + Vite Frontend
- ✅ Express.js REST API
- ✅ Supabase PostgreSQL Database
- ✅ JWT Authentication
- ✅ Patient Management
- ✅ Doctor Management
- ✅ Appointment Management
- ✅ Clinical Consultation Workflow
- ✅ Patient Timeline & Workflow Dashboard
- ✅ Printable Consultation Reports
- ✅ AI Prediction Engine
- ✅ Random Forest Machine Learning
- ✅ Google Gemini AI Integration
- ✅ AI Analytics Dashboard
- ✅ Risk Analytics
- ✅ AI Operational Intelligence
- ✅ Prediction Reports

---

# ✨ Features

## ✅ Sprint 1 – Project Foundation

- Feature-Based Backend Architecture
- React + Vite Frontend
- Tailwind CSS UI
- REST API Foundation
- Responsive Dashboard
- Modular Routing

---

## ✅ Sprint 2 – Authentication

- Supabase Authentication
- JWT Authentication
- Protected Routes
- Login / Logout
- Session Persistence
- User Profile
- Secure REST APIs

---

## ✅ Sprint 3 – Database & CRUD Operations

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
- Doctor Availability
- Soft Delete

### 📅 Appointment Management

- Create Appointment
- Update Appointment
- Cancel Appointment
- Appointment Conflict Prevention
- Appointment Status Tracking

---

## ✅ Sprint 4A – Clinical Consultation

### Clinical Assessment

- Mental Health Assessments
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-up Management

---

## ✅ Sprint 4B – Clinical Workflow

### Workflow Dashboard

- Clinical Statistics
- Workflow KPIs
- Recent Clinical Activities

### Patient Timeline

- Complete Medical Journey
- Timeline Filters
- Status Tracking

### Patient Profile

- Patient Demographics
- Expandable Consultation History
- Linked Clinical Records

### Consultation Summary

- Unified Consultation Report
- Browser Print Support
- Workflow Progress Tracker

---

## ✅ Sprint 5A – AI Predictive Operations Engine

### 🤖 Machine Learning

- Random Forest Classifier
- Healthcare No-Show Prediction
- Model Training
- Prediction History
- Feature Importance Analysis
- Model Metadata

### 🧠 Google Gemini AI

- AI Risk Explanation
- Operational Recommendations
- Natural Language Prediction Summary
- Preventive Suggestions

### 📊 Prediction Module

- Prediction Dashboard
- Train ML Model
- Run Prediction
- Prediction History
- Model Information

---

## ✅ Sprint 5B – AI Analytics & Operational Intelligence

### 📊 Analytics Dashboard

- Executive KPI Cards
- Prediction Activity Feed
- Average Risk Monitoring
- Model Accuracy Monitoring

### 📈 Risk Analytics

- Risk Distribution
- Daily Prediction Trends
- Weekly Prediction Trends
- Monthly Prediction Trends
- Feature Importance Rankings

### 🤖 AI Operational Intelligence

- Executive Summary
- High-Risk Cohort Analysis
- Reminder Strategy
- Scheduling Recommendations
- Operational Recommendations

### 📄 Prediction Report

- Printable Executive Report
- Risk Statistics
- Prediction Summary
- Model Information
- AI Operational Summary

---

# 🏗️ System Architecture

```text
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
 ┌──────────────┴──────────────┐
 ▼                             ▼
Supabase PostgreSQL      Python ML Engine
Database                 (Random Forest)
                               │
                               ▼
                     Prediction Engine
                               │
                               ▼
                     Google Gemini AI
                               │
                               ▼
                 AI Analytics Engine
                               │
                               ▼
         Operational Intelligence Dashboard
```

---

# 🗂️ Project Structure

```text
mental-health-command-center
│
├── backend
│   ├── ml
│   │   ├── dataset
│   │   ├── models
│   │   ├── train_model.py
│   │   └── predict.py
│   │
│   ├── src
│   │   ├── config
│   │   ├── middleware
│   │   ├── routes
│   │   ├── utils
│   │   └── modules
│   │       ├── auth
│   │       ├── patients
│   │       ├── doctors
│   │       ├── appointments
│   │       ├── assessments
│   │       ├── clinicalNotes
│   │       ├── carePlans
│   │       ├── prescriptions
│   │       ├── followUps
│   │       ├── workflow
│   │       ├── prediction
│   │       └── analytics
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

## Core Tables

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

# 🛠️ Technology Stack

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

## Machine Learning

- Python
- Scikit-learn
- Random Forest Classifier
- Joblib

## Artificial Intelligence

- Google Gemini API

## Authentication

- Supabase Auth
- JWT Authentication

---

# 🔐 Security Features

- JWT Authentication
- Protected Routes
- Input Validation
- Secure REST APIs
- Soft Delete Strategy
- Supabase Authentication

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

# 🌐 REST API Endpoints

## Authentication

- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me

## Patients

- GET /api/patients
- POST /api/patients
- PUT /api/patients/:id
- DELETE /api/patients/:id

## Doctors

- GET /api/doctors
- POST /api/doctors
- PUT /api/doctors/:id
- DELETE /api/doctors/:id

## Appointments

- GET /api/appointments
- POST /api/appointments
- PUT /api/appointments/:id
- DELETE /api/appointments/:id

## Clinical Workflow

- GET /api/workflow/dashboard
- GET /api/workflow/patient/:patientId
- GET /api/workflow/timeline/:patientId
- GET /api/workflow/summary/:appointmentId
- GET /api/workflow/progress/:appointmentId

## AI Prediction

- POST /api/prediction/train
- POST /api/prediction/predict
- GET /api/prediction/history
- GET /api/prediction/model-info

## AI Analytics

- GET /api/analytics/dashboard
- GET /api/analytics/risk-distribution
- GET /api/analytics/trends
- GET /api/analytics/insights
- GET /api/analytics/report

# ⚙️ Environment Variables

## Backend (.env)

```env
PORT=5000

SUPABASE_URL=YOUR_SUPABASE_URL

SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY

JWT_SECRET=YOUR_SECRET_KEY

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

---

## Frontend (.env)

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

![Patient Management](image-2.png)

---

## 👨‍⚕️ Doctor Management

![Doctor Management](image-3.png)

---

## 📅 Appointment Management

![Appointment Management](image-4.png)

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

## 📅 Follow-Ups

![FollowUps](image-17.png)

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

## 🤖 Prediction Dashboard

![Prediction Dashboard](image-22.png)

---

## 🧠 Train Machine Learning Model

![Train Model](image-23.png)

---

## 📈 Prediction Result

![Prediction Result](image-24.png)

---

## 📚 Prediction History

![Prediction History](image-25.png)

---

## 📊 Model Information

![Model Information](image-26.png)

---

## 📊 AI Analytics Dashboard

![Analytics Dashboard](image-27.png)

---

## 📈 Risk Analytics

![Risk Analytics](image-28.png)

---

## 🤖 AI Operational Insights

![AI Insights](image-29.png)

---

## 📄 Prediction Report

![Prediction Report](image-30.png)

---

# 🤖 Sprint 5A – AI Predictive Operations Engine

## Machine Learning Dataset

**Dataset**

Healthcare No-Shows Dataset

**Total Records**

106,987

**Prediction Problem**

Hospital Appointment No-Show Prediction

**Target**

Showed_up

---

## Production Machine Learning Model

- Random Forest Classifier
- Tuned Hyperparameters
- Python + Scikit-learn
- Joblib Serialization
- Feature Engineering
- One-Hot Encoding
- Median & Mode Imputation

---

## Model Pipeline

Healthcare Dataset

↓

Data Cleaning

↓

Feature Engineering

↓

Random Forest Classifier

↓

Prediction Probability

↓

Google Gemini AI

↓

Operational Recommendation

---

## AI Prediction Features

- Train Machine Learning Model
- Run Prediction
- Risk Classification
- Prediction History
- Model Information
- Feature Importance
- AI Explanation
- Preventive Recommendations

---

# 🤖 Sprint 5B – AI Analytics & Operational Intelligence

Sprint 5B extends the prediction engine by transforming prediction history into actionable operational intelligence for healthcare administrators.

---

## 📊 Analytics Dashboard

Provides executive KPIs including:

- Total Predictions
- High Risk Patients
- Medium Risk Patients
- Low Risk Patients
- Average No-Show Probability
- Model Accuracy
- Recent Prediction Activity

---

## 📈 Risk Analytics

Interactive analytics including:

- Risk Distribution
- Daily Prediction Trends
- Weekly Prediction Trends
- Monthly Prediction Trends
- Feature Importance Rankings

---

## 🤖 AI Operational Intelligence

Powered by Google Gemini AI.

Generates:

- Executive Summary
- High Risk Cohort Analysis
- Reminder Strategy
- Scheduling Recommendations
- Operational Recommendations

---

## 📄 Prediction Report

Provides printable reports containing:

- Prediction Statistics
- Model Information
- Risk Distribution
- Feature Importance
- AI Insights
- Executive Summary

Supports browser printing.

---

# 📈 Machine Learning Performance

| Metric | Value |
|---------|-------|
| Dataset | Healthcare No-Shows |
| Total Records | 106,987 |
| Training Split | 80% |
| Testing Split | 20% |
| Production Model | Random Forest |
| Accuracy | 79.78% |
| ROC-AUC | 73.08% |

---

## Top Feature Importance

1. Waiting Days (Date.diff)

2. Age

3. SMS Reminder

4. Hypertension

5. Scholarship

---

## AI Stack

### Machine Learning

- Python
- Scikit-learn
- Random Forest
- Joblib

### Artificial Intelligence

- Google Gemini API

### Backend

- Express.js REST APIs

### Database

- Supabase PostgreSQL

### Frontend

- React + Vite
- Tailwind CSS 

# 🛣️ Project Roadmap

## ✅ Sprint 1 – Project Foundation

- Feature-Based Architecture
- React + Vite Setup
- Express Backend
- REST API Foundation
- Tailwind CSS
- Responsive Dashboard

---

## ✅ Sprint 2 – Authentication

- Supabase Authentication
- JWT Authentication
- Protected Routes
- Login & Logout
- User Session Management

---

## ✅ Sprint 3 – Database & CRUD

- Patient Management
- Doctor Management
- Appointment Management
- Search & Pagination
- Appointment Conflict Validation

---

## ✅ Sprint 4A – Clinical Consultation

- Mental Health Assessments
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-Up Management

---

## ✅ Sprint 4B – Clinical Workflow

- Workflow Dashboard
- Patient Timeline
- Patient Profile
- Consultation Summary
- Workflow Progress Tracking

---

## ✅ Sprint 5A – AI Predictive Operations Engine

- Healthcare No-Show Prediction
- Random Forest Classifier
- Model Training
- Prediction History
- Model Information
- Google Gemini AI Explanations

---

## ✅ Sprint 5B – AI Analytics & Operational Intelligence

- Analytics Dashboard
- Risk Analytics
- AI Operational Insights
- Prediction Reports
- Executive KPIs
- Operational Intelligence

---

## 🚧 Sprint 6 – Reporting & Business Intelligence

Planned Features:

- Executive Reports
- PDF Report Export
- Operational Dashboards
- Advanced Business Intelligence
- Department Analytics
- Performance Monitoring

---

## 🚧 Sprint 7 – Deployment & Production

Planned Features:

- Docker Deployment
- CI/CD Pipeline
- Cloud Deployment
- Production Monitoring
- Security Hardening
- Performance Optimization

---

# 📚 Learning Outcomes

This project helped me gain practical experience in:

## Frontend Development

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Responsive UI Design

---

## Backend Development

- Node.js
- Express.js
- REST API Development
- Feature-Based Architecture
- Middleware
- Request Validation

---

## Database

- Supabase PostgreSQL
- Relational Database Design
- CRUD Operations
- Authentication
- Data Relationships

---

## Machine Learning

- Python
- Scikit-learn
- Random Forest Classifier
- Feature Engineering
- Data Preprocessing
- Model Evaluation
- Model Serialization using Joblib

---

## Artificial Intelligence

- Google Gemini AI
- AI Prompt Engineering
- Operational Intelligence
- AI-generated Recommendations
- Executive Summaries

---

## Software Engineering

- Git
- GitHub
- Modular Architecture
- Clean Code Practices
- Debugging
- End-to-End Integration
- Agile Sprint-Based Development

---

# 🎯 Future Enhancements

Future versions of the project may include:

- Deep Learning Models
- Explainable AI (XAI)
- Mental Health Risk Prediction
- Real-Time Monitoring Dashboard
- Email Notifications
- SMS Reminder Integration
- PDF Report Export
- Cloud Deployment
- Docker Containerization
- Kubernetes Deployment
- CI/CD Automation
- Mobile Application
- Multi-Hospital Support
- Role-Based Access Control
- Audit Logging
- Advanced Analytics Dashboard

---

# 👨‍💻 Author

## Kushal Nadella

### 🎓 Education

Integrated M.Tech – Computer Science & Engineering

---

### 💻 GitHub

https://github.com/kushalNadella

---

### 💼 LinkedIn

https://www.linkedin.com/in/kushalnadella/

---

# ⭐ Support

If you found this project helpful,

please consider giving this repository a ⭐ **Star** on GitHub.

Your support encourages future development and continuous improvement.

---

# 📌 Current Project Status

| Sprint | Status |
|---------|--------|
| Sprint 1 – Foundation | ✅ Completed |
| Sprint 2 – Authentication | ✅ Completed |
| Sprint 3 – Database & CRUD | ✅ Completed |
| Sprint 4A – Clinical Consultation | ✅ Completed |
| Sprint 4B – Clinical Workflow | ✅ Completed |
| Sprint 5A – AI Predictive Operations Engine | ✅ Completed |
| Sprint 5B – AI Analytics & Operational Intelligence | ✅ Completed |
| Sprint 6 – Reporting & Business Intelligence | 🚧 Planned |
| Sprint 7 – Deployment & Production | 🚧 Planned |

---

# 📊 Project Summary

### Total Completed Modules

- Authentication
- Patient Management
- Doctor Management
- Appointment Management
- Clinical Consultation
- Clinical Workflow
- Patient Timeline
- Consultation Summary
- AI Prediction Engine
- Machine Learning Integration
- Google Gemini AI Integration
- AI Analytics Dashboard
- Risk Analytics
- AI Operational Insights
- Prediction Reports

---

### Technology Stack

**Frontend**

- React
- Vite
- Tailwind CSS

**Backend**

- Node.js
- Express.js

**Database**

- Supabase PostgreSQL

**Machine Learning**

- Python
- Scikit-learn
- Random Forest Classifier

**Artificial Intelligence**

- Google Gemini API

---

# 📄 License

This project is licensed under the **MIT License**.

---

> **Built with ❤️ using React, Vite, Express.js, Supabase PostgreSQL, Python, Scikit-learn, Google Gemini AI, Tailwind CSS, and modern Full-Stack Development practices.**