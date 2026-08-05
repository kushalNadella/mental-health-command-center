# 🧠 Mental Health Predictive Operations Command Center

> An AI-powered Mental Health Operations Platform that streamlines patient management, clinical workflows, hospital operations, appointment no-show prediction, business intelligence, and executive reporting using Machine Learning and Google Gemini AI.

![Version](https://img.shields.io/badge/Version-1.0.0-success)
![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Frontend](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB)
![Backend](https://img.shields.io/badge/Backend-Express.js-black)
![Database](https://img.shields.io/badge/Database-Supabase-3ECF8E)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-Random%20Forest-blue)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-orange)
![Python](https://img.shields.io/badge/Python-3.11-yellow)

---

# 📌 Overview

The **Mental Health Predictive Operations Command Center** is a full-stack healthcare management platform that combines clinical workflow management, operational analytics, machine learning, and Generative AI into a unified enterprise dashboard.

The system enables hospitals and mental healthcare organizations to manage patients, doctors, appointments, clinical consultations, workflow tracking, predictive operations, AI-assisted analytics, executive reporting, and production monitoring through a modern web application.

Unlike traditional hospital management systems, this platform integrates a **Random Forest Machine Learning model** with **Google Gemini AI** to provide appointment no-show prediction, operational recommendations, analytics, and executive decision support.

---

# 🎯 Project Objectives

The platform is designed to:

- Digitize mental healthcare operations.
- Simplify patient and doctor management.
- Streamline appointment scheduling.
- Manage complete clinical consultation workflows.
- Predict appointment no-show risks using Machine Learning.
- Generate AI-assisted operational insights.
- Provide executive dashboards and business intelligence.
- Deliver production-ready monitoring and reporting capabilities.

---

# 🚀 Key Features

## 🔐 Authentication

- Secure Login
- JWT Authentication
- Supabase Authentication
- Protected Routes
- User Session Management

---

## 👤 Patient Management

- Add Patients
- Update Patient Information
- Search Patients
- Soft Delete
- Patient Profiles

---

## 👨‍⚕️ Doctor Management

- Doctor Registration
- Doctor Availability
- Update Doctor Details
- Search Doctors

---

## 📅 Appointment Management

- Schedule Appointments
- Update Appointments
- Cancel Appointments
- Appointment Status Tracking
- Conflict Detection

---

## 🩺 Clinical Consultation

- Mental Health Assessments
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-Up Management

---

## 📊 Clinical Workflow

- Workflow Dashboard
- Patient Timeline
- Consultation Summary
- Workflow Progress Tracking
- Patient Clinical Profile

---

## 🤖 AI Predictive Operations

- Appointment No-Show Prediction
- Random Forest Machine Learning
- Model Training
- Prediction History
- Model Information
- Feature Importance Analysis

---

## 🧠 Google Gemini AI

- AI Prediction Explanation
- Executive Summaries
- Risk Analysis
- Operational Recommendations
- Scheduling Recommendations
- Reminder Strategies

---

## 📈 AI Analytics

- Analytics Dashboard
- Risk Analytics
- Trend Analysis
- Operational Intelligence
- Prediction Reports

---

## 📊 Business Intelligence

- Executive Dashboard
- Clinical Reports
- Operations Reports
- Executive Reports
- Printable Reports

---

## ⚙️ Production Monitoring

- System Health Monitoring
- Backend Status
- Database Status
- Machine Learning Status
- Gemini AI Status
- Settings Dashboard

---

# 🏗️ System Architecture

```text
                    React + Vite Frontend
                            │
                            ▼
                  Express REST API Server
                            │
      ┌─────────────────────┼──────────────────────┐
      ▼                     ▼                      ▼
 Authentication      Business Logic         Reporting Engine
      │                     │                      │
      └──────────────┬──────┴──────────────┬───────┘
                     ▼                     ▼
            Supabase PostgreSQL      Python ML Engine
                                           │
                                           ▼
                              Random Forest Classifier
                                           │
                                           ▼
                                 Google Gemini AI
                                           │
                                           ▼
                    AI Analytics & Executive Intelligence
```

---

# 🏥 Major Modules

The application consists of the following enterprise modules:

### Authentication

- Login
- Logout
- Protected Routes

### Patient Management

- CRUD Operations
- Search
- Profile Management

### Doctor Management

- Doctor Registration
- Availability Management

### Appointment Management

- Scheduling
- Conflict Detection
- Status Tracking

### Clinical Consultation

- Assessments
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-Ups

### Clinical Workflow

- Workflow Dashboard
- Timeline
- Consultation Summary

### AI Prediction

- Random Forest Classifier
- Model Training
- Prediction Engine

### AI Analytics

- Analytics Dashboard
- Risk Analytics
- AI Insights
- Prediction Reports

### Business Intelligence

- Executive Reports
- Clinical Reports
- Operations Reports

### Production Monitoring

- System Status
- Settings
- Health Monitoring

---

# 💻 Technology Stack

## Frontend

- React 18
- Vite
- Tailwind CSS
- React Router
- Axios

---

## Backend

- Node.js
- Express.js

---

## Database

- Supabase PostgreSQL

---

## Machine Learning

- Python
- Scikit-learn
- Random Forest Classifier
- Joblib

---

## Artificial Intelligence

- Google Gemini API

---

## Security

- JWT Authentication
- Helmet
- Express Rate Limiter
- CORS
- Compression
- Environment Validation

---

# 📊 Project Statistics

| Category | Details |
|----------|---------|
| Version | 1.0.0 |
| Architecture | Feature-Based Clean Architecture |
| Frontend | React + Vite |
| Backend | Express.js |
| Database | Supabase PostgreSQL |
| ML Model | Random Forest |
| AI | Google Gemini |
| Dataset | Healthcare No-Shows Dataset |
| Dataset Size | 106,987 Records |
| Prediction Accuracy | 79.78% |
| Status | Production Ready |
# 📁 Project Structure

```text
mental-health-command-center/
│
├── backend/
│   ├── ml/
│   │   ├── dataset/
│   │   │   └── healthcare_noshows.csv
│   │   ├── models/
│   │   │   ├── model.joblib
│   │   │   ├── preprocessor.joblib
│   │   │   └── model_metadata.json
│   │   ├── train_model.py
│   │   ├── predict.py
│   │   └── benchmark_models.py
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── modules/
│   │       ├── auth/
│   │       ├── patients/
│   │       ├── doctors/
│   │       ├── appointments/
│   │       ├── assessments/
│   │       ├── clinicalNotes/
│   │       ├── carePlans/
│   │       ├── prescriptions/
│   │       ├── followUps/
│   │       ├── workflow/
│   │       ├── prediction/
│   │       ├── analytics/
│   │       └── reports/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       └── utils/
│
├── deployment_guide.md
├── production_checklist.md
├── env_variables.md
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/kushalNadella/mental-health-command-center.git

cd mental-health-command-center
```

---

# 📦 Backend Setup

```bash
cd backend

npm install
```

Run backend

```bash
npm run dev
```

Backend URL

```
http://localhost:5000
```

---

# 💻 Frontend Setup

```bash
cd frontend

npm install
```

Run frontend

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🐍 Machine Learning Setup

Install Python packages

```bash
pip install pandas

pip install numpy

pip install scikit-learn

pip install joblib

pip install google-generativeai
```

Train the production model

```bash
python backend/ml/train_model.py
```

Model artifacts generated

```
backend/ml/models/

model.joblib

preprocessor.joblib

model_metadata.json
```

---

# 🔑 Environment Variables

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

# ▶️ Running the Complete Application

## Terminal 1

Backend

```bash
cd backend

npm run dev
```

---

## Terminal 2

Frontend

```bash
cd frontend

npm run dev
```

---

## Verify Backend Health

```
GET

http://localhost:5000/api/health
```

Expected Response

```json
{
    "status":"healthy",
    "server":"online",
    "database":"connected",
    "ml_model":"loaded",
    "gemini":"configured",
    "version":"1.0.0"
}
```

---

# 🤖 Machine Learning Pipeline

The AI Predictive Operations Engine is built using a production-trained **Random Forest Classifier**.

### Dataset

Healthcare No-Shows Dataset

- 106,987 Appointment Records
- Real-world Healthcare Dataset
- Binary Classification

Target Variable

```
Showed_up
```

---

## Preprocessing Pipeline

✔ Missing Value Handling

✔ Feature Engineering

✔ One-Hot Encoding

✔ Train/Test Split (80/20)

✔ Feature Transformation

✔ Model Serialization

---

## Production Model

Algorithm

```
Random Forest Classifier
```

Hyperparameters

```
criterion = gini

max_depth = 10

min_samples_split = 2

n_estimators = 100

random_state = 42
```

---

## Model Performance

| Metric | Value |
|---------|-------|
| Accuracy | 79.78% |
| ROC-AUC | 73.08% |
| Dataset | Healthcare No-Shows |
| Records | 106,987 |
| Model | Random Forest |

---

# 🧠 Google Gemini AI Integration

Google Gemini acts as an **Operational Decision Support System**.

Gemini does **NOT** replace the Machine Learning model.

Instead, it enhances predictions by generating:

- Executive Summaries
- Operational Insights
- Risk Interpretation
- Scheduling Recommendations
- Reminder Strategies
- Hospital Decision Support

---

## AI Workflow

```
Patient Data

↓

Random Forest Prediction

↓

Prediction Probability

↓

Google Gemini AI

↓

Natural Language Explanation

↓

Operational Recommendation

↓

Executive Dashboard
```

---

# 🔄 Complete Application Workflow

```
Authentication

↓

Dashboard

↓

Patient Registration

↓

Doctor Registration

↓

Appointment Scheduling

↓

Clinical Consultation

↓

Workflow Tracking

↓

Machine Learning Prediction

↓

AI Analytics

↓

Business Intelligence

↓

Executive Reports

↓

Production Monitoring
```

---

# 🏥 Production Features

The application includes enterprise-ready capabilities:

- Secure Authentication
- Clinical Workflow Management
- AI Prediction Engine
- AI Analytics
- Executive Reporting
- Health Monitoring
- Production Settings
- Error Handling
- Security Middleware
- Deployment Documentation

---

# 🌐 REST API Documentation

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/login` | User Login |
| POST | `/api/auth/logout` | User Logout |
| GET | `/api/auth/me` | Current User |

---

## Patients

| Method | Endpoint |
|---------|----------|
| GET | `/api/patients` |
| POST | `/api/patients` |
| PUT | `/api/patients/:id` |
| DELETE | `/api/patients/:id` |

---

## Doctors

| Method | Endpoint |
|---------|----------|
| GET | `/api/doctors` |
| POST | `/api/doctors` |
| PUT | `/api/doctors/:id` |
| DELETE | `/api/doctors/:id` |

---

## Appointments

| Method | Endpoint |
|---------|----------|
| GET | `/api/appointments` |
| POST | `/api/appointments` |
| PUT | `/api/appointments/:id` |
| DELETE | `/api/appointments/:id` |

---

## Clinical Consultation

### Assessments

- GET `/api/assessments`
- POST `/api/assessments`

### Clinical Notes

- GET `/api/clinical-notes`
- POST `/api/clinical-notes`

### Care Plans

- GET `/api/care-plans`
- POST `/api/care-plans`

### Prescriptions

- GET `/api/prescriptions`
- POST `/api/prescriptions`

### Follow-ups

- GET `/api/follow-ups`
- POST `/api/follow-ups`

---

## Clinical Workflow

| Endpoint |
|----------|
| GET `/api/workflow/dashboard` |
| GET `/api/workflow/patient/:patientId` |
| GET `/api/workflow/timeline/:patientId` |
| GET `/api/workflow/summary/:appointmentId` |
| GET `/api/workflow/progress/:appointmentId` |

---

## AI Prediction

| Endpoint |
|----------|
| POST `/api/prediction/train` |
| POST `/api/prediction/predict` |
| GET `/api/prediction/history` |
| GET `/api/prediction/model-info` |

---

## AI Analytics

| Endpoint |
|----------|
| GET `/api/analytics/dashboard` |
| GET `/api/analytics/risk-distribution` |
| GET `/api/analytics/trends` |
| GET `/api/analytics/insights` |
| GET `/api/analytics/report` |

---

## Reports & Business Intelligence

| Endpoint |
|----------|
| GET `/api/reports/dashboard` |
| GET `/api/reports/clinical` |
| GET `/api/reports/operations` |
| GET `/api/reports/executive` |
| GET `/api/reports/export` |

---

## Production Monitoring

| Endpoint |
|----------|
| GET `/api/health` |

---

# 📸 Application Screenshots

## 🔐 Authentication

- Login Page
- Secure Authentication

---

## 📊 Dashboard

- Executive Dashboard
- KPI Cards
- Recent Activity

---

## 👤 Patient Management

- Register Patient
- Search Patients
- Patient Profile

---

## 👨‍⚕️ Doctor Management

- Doctor Registration
- Doctor Availability

---

## 📅 Appointment Management

- Schedule Appointment
- Appointment Status

---

## 🩺 Clinical Consultation

- Mental Health Assessment
- Clinical Notes
- Care Plans
- Prescriptions
- Follow-ups

---

## 📊 Clinical Workflow

- Workflow Dashboard
- Patient Timeline
- Consultation Summary
- Workflow Progress

---

## 🤖 AI Prediction

- Prediction Dashboard
- Train Model
- Prediction Result
- Prediction History
- Model Information

---

## 📈 AI Analytics

- Analytics Dashboard
- Risk Analytics
- AI Operational Insights
- Prediction Reports

---

## 📊 Business Intelligence

- Reports Dashboard
- Clinical Reports
- Operations Reports
- Executive Reports

---

## ⚙️ Production Monitoring

- System Status
- Settings
- Health Monitoring

---

# 🔐 Security Features

The application implements multiple production-grade security layers.

### Authentication

- JWT Authentication
- Protected Routes
- Session Validation

---

### API Security

- Helmet HTTP Headers
- Rate Limiting
- Secure CORS
- Centralized Error Handling
- Request Logging

---

### Backend Protection

- Input Validation
- Environment Validation
- Graceful Shutdown
- API Health Monitoring

---

### Frontend Protection

- Protected Pages
- Route Guards
- Error Pages
- Loading States

---

# 🚀 Production Readiness

The application has been prepared for production deployment.

### Performance

- Optimized API Responses
- Feature-Based Architecture
- Modular Components
- Efficient Routing

---

### Reliability

- Health Check API
- Backend Monitoring
- ML Model Status
- Gemini AI Status
- Database Status

---

### Scalability

- Modular Backend
- Service Layer
- Reusable Components
- Feature-Based Modules

---

# 🌍 Deployment Guide

Deployment documentation included in the repository:

- deployment_guide.md
- production_checklist.md
- env_variables.md

Recommended deployment platforms:

### Frontend

- Vercel
- Netlify

### Backend

- Render
- Railway

### Database

- Supabase

---

# ❤️ Health Monitoring

The application exposes a production health endpoint.

```
GET /api/health
```

Example response:

```json
{
  "status": "healthy",
  "server": "online",
  "database": "connected",
  "ml_model": "loaded",
  "gemini": "configured",
  "version": "1.0.0"
}
```

The System Status page continuously monitors:

- Backend API
- Database
- Machine Learning Model
- Gemini AI
- Server Health

---

# 📈 Enterprise Capabilities

✔ Secure Authentication

✔ Clinical Workflow Management

✔ AI Prediction Engine

✔ Business Intelligence

✔ Executive Reporting

✔ Operational Analytics

✔ Machine Learning

✔ Google Gemini AI

✔ Production Monitoring

✔ Deployment Documentation

---
# 🔄 Application Workflow

The platform follows an end-to-end healthcare operational workflow.

```text
User Authentication
        │
        ▼
Dashboard
        │
        ▼
Patient Registration
        │
        ▼
Doctor Registration
        │
        ▼
Appointment Scheduling
        │
        ▼
Clinical Consultation
        │
        ▼
Workflow Management
        │
        ▼
Machine Learning Prediction
        │
        ▼
Google Gemini AI Analysis
        │
        ▼
Analytics Dashboard
        │
        ▼
Business Intelligence Reports
        │
        ▼
Executive Decision Support
        │
        ▼
Production Monitoring
```

---

# 🧪 Testing

The project has been tested across all major modules.

## Functional Testing

- Authentication
- Patient Management
- Doctor Management
- Appointment Management
- Clinical Consultation
- Workflow Module
- AI Prediction
- AI Analytics
- Reports
- System Status

---

## API Testing

- Authentication APIs
- CRUD APIs
- Prediction APIs
- Analytics APIs
- Reports APIs
- Health API

---

## Machine Learning Validation

- Dataset preprocessing verified
- Model training verified
- Model serialization verified
- Prediction pipeline verified
- Feature importance verified

---

## AI Verification

Google Gemini AI successfully generates:

- Executive Summaries
- Operational Insights
- Risk Analysis
- Reminder Strategies
- Scheduling Recommendations

---

## Build Verification

Frontend

```bash
npm run build
```

Backend

```bash
npm run dev
```

Health Check

```text
GET /api/health
```

All modules verified successfully.

---

# 📊 Performance

## Machine Learning

Dataset

- Healthcare No-Shows Dataset

Records

- 106,987

Model

- Random Forest Classifier

Accuracy

- 79.78%

ROC-AUC

- 73.08%

---

## Frontend

- React 18
- Vite
- Tailwind CSS
- Responsive Design
- Lazy Loaded Components

---

## Backend

- Express.js
- Feature-Based Architecture
- REST APIs
- Helmet Security
- Rate Limiting
- Compression

---

# 📖 Learning Outcomes

This project demonstrates practical experience in:

### Full Stack Development

- React
- Express.js
- REST APIs
- Supabase

---

### Database Engineering

- PostgreSQL
- Relational Database Design
- CRUD Operations

---

### Machine Learning

- Data Preprocessing
- Feature Engineering
- Random Forest Classification
- Model Evaluation
- Joblib Serialization

---

### Artificial Intelligence

- Google Gemini AI
- Prompt Engineering
- AI-assisted Decision Support

---

### Software Engineering

- Modular Architecture
- Clean Code
- Git & GitHub
- Production Deployment
- Debugging
- API Design

---

# 🚀 Future Enhancements

Future releases may include:

- Multi-Hospital Support
- Role-Based Access Control
- Email Notifications
- SMS Reminder Integration
- Explainable AI (XAI)
- Deep Learning Models
- Mobile Application
- Docker Containerization
- Kubernetes Deployment
- CI/CD Pipeline
- Cloud Monitoring
- Audit Logging
- Multi-language Support

---

# 👨‍💻 Author

## Kushal Nadella

Integrated M.Tech – Computer Science & Engineering

### GitHub

https://github.com/kushalNadella

### LinkedIn

https://www.linkedin.com/in/kushhalnadella/

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a Pull Request.

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

Your support motivates continuous improvement and future open-source contributions.

---

# 📜 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

# 🏆 Project Summary

| Category | Status |
|----------|--------|
| Authentication | ✅ Completed |
| Patient Management | ✅ Completed |
| Doctor Management | ✅ Completed |
| Appointment Management | ✅ Completed |
| Clinical Consultation | ✅ Completed |
| Clinical Workflow | ✅ Completed |
| AI Prediction Engine | ✅ Completed |
| Google Gemini AI Integration | ✅ Completed |
| AI Analytics | ✅ Completed |
| Business Intelligence | ✅ Completed |
| Production Monitoring | ✅ Completed |
| Security Hardening | ✅ Completed |
| Deployment Documentation | ✅ Completed |

---

# 📌 Version Information

| Property | Value |
|----------|-------|
| Project Name | Mental Health Predictive Operations Command Center |
| Version | 1.0.0 |
| Release Type | Stable |
| Architecture | Feature-Based Clean Architecture |
| Frontend | React + Vite |
| Backend | Express.js |
| Database | Supabase PostgreSQL |
| Machine Learning | Random Forest Classifier |
| Artificial Intelligence | Google Gemini AI |
| Dataset | Healthcare No-Shows Dataset |
| Dataset Size | 106,987 Records |
| Prediction Accuracy | 79.78% |
| Deployment Status | Production Ready |

---

# 🙏 Acknowledgements

Special thanks to the open-source community and the developers of:

- React
- Vite
- Express.js
- Supabase
- Scikit-learn
- Google Gemini AI
- Tailwind CSS
- Node.js
- Python

whose technologies made this project possible.

---

<div align="center">

# 🧠 Mental Health Predictive Operations Command Center

### AI-Powered • Machine Learning • Business Intelligence • Production Ready

**Version 1.0.0**

⭐ If you enjoyed this project, don't forget to star the repository!

</div>