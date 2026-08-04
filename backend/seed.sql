-- ==============================================================================
-- Mental Health Predictive Operations Command Center - Sprint 3 Seed Data
-- Sample Records for Testing Patients, Doctors, and Appointments
-- ==============================================================================

-- 1. Insert Initial Manager / Operator User
INSERT INTO users (user_id, full_name, email, phone_number, role, status)
VALUES 
  ('a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d', 'Sarah Jenkins', 'manager@commandcenter.health', '+1-555-0192', 'Manager', 'Active')
ON CONFLICT (email) DO NOTHING;

-- 2. Insert Sample Doctors
INSERT INTO doctors (doctor_id, full_name, specialization, phone_number, email, address, availability_status)
VALUES 
  ('d1111111-1111-1111-1111-111111111111', 'Dr. Marcus Vance', 'Clinical Psychiatry', '+1-555-0101', 'marcus.vance@commandcenter.health', 'Suite 402, Behavioral Health Wing', 'Available'),
  ('d2222222-2222-2222-2222-222222222222', 'Dr. Elena Rostova', 'Neuropsychology', '+1-555-0102', 'elena.rostova@commandcenter.health', 'Suite 305, Cognitive Research Center', 'Available'),
  ('d3333333-3333-3333-3333-333333333333', 'Dr. Jonathan Reed', 'Adolescent Behavioral Therapy', '+1-555-0103', 'jonathan.reed@commandcenter.health', 'Suite 108, Pediatric Care Unit', 'On Leave')
ON CONFLICT (email) DO NOTHING;

-- 3. Insert Sample Patients
INSERT INTO patients (patient_id, full_name, date_of_birth, gender, phone_number, email, address, emergency_contact)
VALUES 
  ('p1111111-1111-1111-1111-111111111111', 'Robert Chen', '1988-04-12', 'Male', '+1-555-0201', 'robert.chen@example.com', '742 Evergreen Terrace, Springfield', 'Linda Chen (Spouse) - +1-555-0991'),
  ('p2222222-2222-2222-2222-222222222222', 'Amanda Miller', '1995-09-23', 'Female', '+1-555-0202', 'amanda.m@example.com', '124 Conch Street, Bikini Bottom', 'David Miller (Father) - +1-555-0992'),
  ('p3333333-3333-3333-3333-333333333333', 'Jordan Taylor', '2001-11-05', 'Other', '+1-555-0203', 'jordan.t@example.com', '456 Oak Avenue, Metropolis', 'Sam Taylor (Sibling) - +1-555-0993')
ON CONFLICT DO NOTHING;

-- 4. Insert Sample Appointments
INSERT INTO appointments (appointment_id, patient_id, doctor_id, manager_id, appointment_date, appointment_time, status, notes)
VALUES 
  (
    'b1111111-1111-1111-1111-111111111111',
    'p1111111-1111-1111-1111-111111111111',
    'd1111111-1111-1111-1111-111111111111',
    'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d',
    '2026-08-10',
    '10:00:00',
    'Scheduled',
    'Initial psychiatric evaluation and intake assessment.'
  ),
  (
    'b2222222-2222-2222-2222-222222222222',
    'p2222222-2222-2222-2222-222222222222',
    'd2222222-2222-2222-2222-222222222222',
    'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d',
    '2026-08-10',
    '11:30:00',
    'In Progress',
    'Cognitive assessment follow-up session.'
  )
ON CONFLICT DO NOTHING;
