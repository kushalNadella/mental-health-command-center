# 🧠 Mental Health Predictive Operations Command Center

> An AI-powered Mental Health Operations Platform that streamlines patient management, clinical workflows, appointment scheduling, and AI-powered operational prediction using modern full-stack technologies.

![Status](https://img.shields.io/badge/Status-Active-success)
![Sprint](https://img.shields.io/badge/Sprint-5A-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![React](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)
![Express](https://img.shields.io/badge/Backend-Express.js-000000)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)
![Python](https://img.shields.io/badge/ML-Python-blue)
![RandomForest](https://img.shields.io/badge/Model-Random%20Forest-success)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-orange)

---

# 📌 Overview

The **Mental Health Predictive Operations Command Center** is a production-ready healthcare platform that helps hospitals and mental health centers manage patients, doctors, appointments, clinical consultations, workflow tracking, and AI-assisted operational predictions.

The project follows a **feature-based modular architecture** using **React, Express.js, Supabase PostgreSQL, Python Machine Learning, and Google Gemini AI**.

Sprint 5A introduces an **AI Predictive Operations Engine** capable of predicting appointment no-show risk using a trained Random Forest Classifier while generating human-readable operational explanations using Google Gemini.

---

# 🚀 Project Highlights

- ✅ Feature-Based Clean Architecture
- ✅ JWT & Supabase Authentication
- ✅ Patient, Doctor & Appointment Management
- ✅ Clinical Consultation Workflow
- ✅ Patient Timeline & Workflow Dashboard
- ✅ Printable Consultation Reports
- ✅ AI Prediction Engine
- ✅ Random Forest Machine Learning Pipeline
- ✅ Google Gemini AI Operational Explanation
- ✅ Healthcare No-Show Prediction
- ✅ Model Training & Prediction History

---

# ✨ Features

## ✅ Sprint 1 – Foundation

- Clean Architecture
- Feature-Based Backend
- React + Vite Frontend
- Tailwind CSS
- REST API Foundation
- Responsive Dashboard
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

## ✅ Sprint 4A – Clinical Consultation

- Mental Health Assessments
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-ups

---

## ✅ Sprint 4B – Clinical Workflow

### Workflow Dashboard

- Clinical Statistics
- Workflow Metrics
- Recent Clinical Activity

### Patient Timeline

- Chronological Medical Journey
- Timeline Filters
- Status Tracking

### Patient Profile

- Complete Patient Information
- Expandable Consultation History
- Linked Clinical Records

### Consultation Summary

- Unified Clinical Report
- Printable Report
- Workflow Progress Tracker

---

## ✅ Sprint 5A – AI Predictive Operations Engine

### 🤖 Machine Learning

- Random Forest Classifier
- Model Training
- Healthcare No-Show Prediction
- Feature Importance Analysis
- Model Metadata
- Prediction History

### 🧠 AI Assistance

- Google Gemini AI Integration
- Operational Explanation
- Risk Interpretation
- Preventive Recommendations

### 📊 Prediction Dashboard

- Train ML Model
- Run Prediction
- Prediction History
- Model Information
- AI Risk Analysis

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
        ├───────────────┐
        ▼               ▼
Supabase DB      Python ML Engine
                        │
                        ▼
          Random Forest Classifier
                        │
                        ▼
            Google Gemini AI
                        │
                        ▼
             AI Prediction Results
```

---

# 🗂️ Project Structure

```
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
│   │   ├── modules
│   │   │
│   │   ├── auth
│   │   ├── patients
│   │   ├── doctors
│   │   ├── appointments
│   │   ├── assessments
│   │   ├── clinicalNotes
│   │   ├── carePlans
│   │   ├── prescriptions
│   │   ├── followUps
│   │   ├── workflow
│   │   └── prediction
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

## Machine Learning

- Python
- Scikit-learn
- Random Forest Classifier
- Joblib

## AI

- Google Gemini API

## Authentication

- Supabase Auth
- JWT

---

# 🔐 Security Features

- JWT Authentication
- Protected Routes
- Input Validation
- Soft Delete
- Secure REST APIs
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

# 🌐 API Endpoints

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

## Workflow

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

## 🤖 AI Prediction Dashboard

![Prediction Dashboard](image-22.png)

---

## 🧠 Train ML Model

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

# 🤖 AI Predictive Operations Engine

## Machine Learning Dataset

- Dataset: **Healthcare No-Shows Dataset**
- Total Records: **106,987**
- Healthcare Appointment Records
- Real-world Operational Dataset

### Production Model

- Random Forest Classifier
- Tuned Hyperparameters
- Python + Scikit-learn
- Joblib Model Serialization

### AI Assistance

- Google Gemini AI
- Operational Risk Explanation
- Preventive Recommendations
- Natural Language Analysis

---

# 📈 Model Performance

| Metric | Value |
|---------|------:|
| Dataset Size | 106,987 Records |
| Training Split | 80% |
| Testing Split | 20% |
| Model | Random Forest |
| Accuracy | 79.78% |
| ROC-AUC | 73.08% |

### Top Feature Importance

- Waiting Days
- Age
- SMS Reminder
- Hypertension
- Scholarship

---

# 🛣️ Roadmap

## ✅ Sprint 1

Project Foundation

## ✅ Sprint 2

Authentication & Authorization

## ✅ Sprint 3

Database Design & CRUD

## ✅ Sprint 4A

Clinical Consultation Module

## ✅ Sprint 4B

Clinical Workflow & Patient Timeline

## ✅ Sprint 5A

AI Predictive Operations Engine

## 🚧 Sprint 5B

AI Analytics & Operational Intelligence

## 🚧 Sprint 6

Reporting & Business Intelligence

## 🚧 Sprint 7

Deployment, Security & Production

---

# 📚 Learning Outcomes

During this project, I gained practical experience in:

- Building scalable healthcare applications.
- Developing secure REST APIs using Express.js.
- Implementing authentication using Supabase Auth and JWT.
- Designing relational PostgreSQL databases.
- Building feature-based backend architecture.
- Developing responsive React applications using Vite.
- Implementing complete CRUD workflows.
- Building clinical workflow management systems.
- Creating patient timeline visualizations.
- Aggregating relational healthcare records.
- Developing AI-powered prediction systems.
- Training Machine Learning models using Python and Scikit-learn.
- Integrating Google Gemini AI for operational explanations.
- Deploying ML models using Joblib.
- Using Git and GitHub for version control.

---

# 🎯 Future Enhancements

- Mental Health Risk Prediction
- Deep Learning Models
- Explainable AI Dashboard
- Clinical Decision Support
- PDF Report Generation
- Email & SMS Notifications
- Real-Time Alerts
- Patient Risk Monitoring
- Analytics Dashboard
- Cloud Deployment
- Docker Support
- CI/CD Pipeline

---

# 👨‍💻 Author

**Kushal Nadella**

### GitHub

https://github.com/kushalNadella

### LinkedIn

https://www.linkedin.com/in/kushalnadella/

---

# ⭐ Support

If you found this project helpful, please consider giving it a **⭐ Star** on GitHub.

Your support motivates future development and AI-powered healthcare innovation.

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
| Sprint 5B – AI Analytics & Operational Intelligence | 🚧 In Progress |
| Sprint 6 – Reporting & Business Intelligence | ⏳ Planned |
| Sprint 7 – Deployment & Production | ⏳ Planned |

---

> **Built with ❤️ using React, Vite, Express.js, Supabase PostgreSQL, Python, Scikit-learn, Google Gemini AI, Tailwind CSS, and modern Full-Stack Development practices.**