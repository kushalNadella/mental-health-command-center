import { getPatients, getPatientById } from '../patients/patient.service.js';
import { getDoctors } from '../doctors/doctor.service.js';
import { getAppointments, getAppointmentById } from '../appointments/appointment.service.js';
import { getAssessments, getAssessmentByAppointmentId } from '../assessment/service.js';
import { getClinicalNotes, getClinicalNotesByAppointmentId } from '../clinicalNotes/service.js';
import { getCarePlans } from '../carePlans/service.js';
import { getPrescriptions } from '../prescriptions/service.js';
import { getFollowUps } from '../followUps/service.js';

/**
 * Calculate patient age from date of birth
 */
const calculateAge = (dob) => {
  if (!dob) return 'N/A';
  const birthDate = new Date(dob);
  const diff = Date.now() - birthDate.getTime();
  const ageDate = new Date(diff);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
};

/**
 * 1. WORKFLOW DASHBOARD METRICS & RECENT ACTIVITY
 */
export const getWorkflowDashboard = async () => {
  const [
    patientsRes,
    doctorsRes,
    apptsRes,
    assessmentsRes,
    notesRes,
    carePlansRes,
    prescriptionsRes,
    followUpsRes
  ] = await Promise.all([
    getPatients({ limit: 1000 }),
    getDoctors({ limit: 1000 }),
    getAppointments({ limit: 1000 }),
    getAssessments({ limit: 1000 }),
    getClinicalNotes({ limit: 1000 }),
    getCarePlans({ limit: 1000 }),
    getPrescriptions({ limit: 1000 }),
    getFollowUps({ limit: 1000 })
  ]);

  const patients = patientsRes.data || [];
  const doctors = doctorsRes.data || [];
  const appointments = apptsRes.data || [];
  const assessments = assessmentsRes.data || [];
  const notes = notesRes.data || [];
  const carePlans = carePlansRes.data || [];
  const prescriptions = prescriptionsRes.data || [];
  const followUps = followUpsRes.data || [];

  const pendingConsultations = appointments.filter(a =>
    a.status === 'Scheduled' || a.consultation_status === 'Pending'
  ).length;

  const completedConsultations = appointments.filter(a =>
    a.status === 'Completed' || a.consultation_status === 'Completed' || a.consultation_status === 'Care Plan Completed'
  ).length;

  const activeCarePlans = carePlans.filter(c => c.care_status === 'Active').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysFollowUps = followUps.filter(f =>
    f.status === 'Scheduled' || (f.followup_date && f.followup_date.startsWith(todayStr))
  ).length;

  // Recent Activity Stream (last 5 of each)
  const recentAppointments = appointments.slice(0, 5);
  const recentAssessments = assessments.slice(0, 5);
  const recentNotes = notes.slice(0, 5);
  const recentPrescriptions = prescriptions.slice(0, 5);
  const recentFollowUps = followUps.slice(0, 5);

  return {
    metrics: {
      totalPatients: patients.length,
      totalDoctors: doctors.length,
      totalAppointments: appointments.length,
      totalConsultations: assessments.length + notes.length,
      pendingConsultations,
      completedConsultations,
      activeCarePlans,
      todaysFollowUps,
      totalPrescriptions: prescriptions.length
    },
    recentActivity: {
      latestAppointments: recentAppointments,
      latestAssessments: recentAssessments,
      latestClinicalNotes: recentNotes,
      latestPrescriptions: recentPrescriptions,
      latestFollowUps: recentFollowUps
    }
  };
};

/**
 * 2. PATIENT PROFILE (COMPREHENSIVE JOURNEY)
 */
export const getPatientProfile = async (patientId) => {
  const patient = await getPatientById(patientId);
  if (!patient) {
    const err = new Error('Patient record not found');
    err.statusCode = 404;
    throw err;
  }

  // Get all appointments for patient
  const apptsRes = await getAppointments({ patient_id: patientId, limit: 1000 });
  const patientAppts = apptsRes.data || [];

  // Fetch linked consultation records for each appointment
  const populatedAppts = await Promise.all(patientAppts.map(async (appt) => {
    const [assessment, note, carePlansRes, rxRes, fuRes] = await Promise.all([
      getAssessmentByAppointmentId(appt.appointment_id),
      getClinicalNotesByAppointmentId(appt.appointment_id),
      getCarePlans({ limit: 100 }),
      getPrescriptions({ limit: 100 }),
      getFollowUps({ limit: 100 })
    ]);

    const linkedCarePlan = (carePlansRes.data || []).find(c => c.appointment_id === appt.appointment_id) || null;
    const linkedPrescriptions = (rxRes.data || []).filter(p => p.appointment_id === appt.appointment_id);
    const linkedFollowUps = (fuRes.data || []).filter(f => f.appointment_id === appt.appointment_id);

    return {
      ...appt,
      assessment,
      clinical_note: note,
      care_plan: linkedCarePlan,
      prescriptions: linkedPrescriptions,
      follow_ups: linkedFollowUps
    };
  }));

  return {
    patient: {
      ...patient,
      age: calculateAge(patient.date_of_birth)
    },
    appointmentHistory: populatedAppts
  };
};

/**
 * 3. CHRONOLOGICAL PATIENT TIMELINE
 */
export const getPatientTimeline = async (patientId) => {
  const profile = await getPatientProfile(patientId);
  const events = [];

  profile.appointmentHistory.forEach((appt) => {
    // 1. Appointment Event
    events.push({
      event_id: `evt-appt-${appt.appointment_id}`,
      type: 'APPOINTMENT',
      title: 'Appointment Scheduled',
      date: appt.appointment_date,
      time: appt.appointment_time,
      doctor_name: appt.doctor_name,
      doctor_specialization: appt.doctor_specialization,
      status: appt.status,
      summary: appt.notes || 'Clinical consultation appointment scheduled.',
      details: {
        appointment_id: appt.appointment_id,
        consultation_status: appt.consultation_status || 'Pending'
      }
    });

    // 2. Assessment Event
    if (appt.assessment) {
      events.push({
        event_id: `evt-ass-${appt.assessment.assessment_id}`,
        type: 'ASSESSMENT',
        title: 'Assessment Completed',
        date: appt.assessment.assessment_date || appt.appointment_date,
        time: appt.appointment_time,
        doctor_name: appt.doctor_name,
        doctor_specialization: appt.doctor_specialization,
        status: appt.assessment.severity,
        summary: `Diagnosis: ${appt.assessment.diagnosis}`,
        details: {
          symptoms: appt.assessment.symptoms,
          severity: appt.assessment.severity,
          diagnosis: appt.assessment.diagnosis
        }
      });
    }

    // 3. Clinical Notes Event
    if (appt.clinical_note) {
      events.push({
        event_id: `evt-note-${appt.clinical_note.note_id}`,
        type: 'CLINICAL_NOTE',
        title: 'Clinical Notes Recorded',
        date: appt.appointment_date,
        time: appt.appointment_time,
        doctor_name: appt.doctor_name,
        doctor_specialization: appt.doctor_specialization,
        status: 'Completed',
        summary: appt.clinical_note.consultation_notes,
        details: {
          observations: appt.clinical_note.observations,
          recommendations: appt.clinical_note.recommendations
        }
      });
    }

    // 4. Care Plan Event
    if (appt.care_plan) {
      events.push({
        event_id: `evt-cp-${appt.care_plan.care_plan_id}`,
        type: 'CARE_PLAN',
        title: 'Care Plan Created',
        date: appt.appointment_date,
        time: appt.appointment_time,
        doctor_name: appt.doctor_name,
        doctor_specialization: appt.doctor_specialization,
        status: appt.care_plan.care_status,
        summary: appt.care_plan.treatment_plan,
        details: {
          therapy: appt.care_plan.therapy_recommendation,
          lifestyle: appt.care_plan.lifestyle_recommendation
        }
      });
    }

    // 5. Prescriptions Events
    if (appt.prescriptions && appt.prescriptions.length > 0) {
      appt.prescriptions.forEach((rx) => {
        events.push({
          event_id: `evt-rx-${rx.prescription_id}`,
          type: 'PRESCRIPTION',
          title: `Prescription Issued: ${rx.medicine_name}`,
          date: appt.appointment_date,
          time: appt.appointment_time,
          doctor_name: appt.doctor_name,
          doctor_specialization: appt.doctor_specialization,
          status: 'Active',
          summary: `${rx.medicine_name} ${rx.dosage} (${rx.frequency}) for ${rx.duration}`,
          details: {
            instructions: rx.instructions
          }
        });
      });
    }

    // 6. Follow-up Events
    if (appt.follow_ups && appt.follow_ups.length > 0) {
      appt.follow_ups.forEach((fu) => {
        events.push({
          event_id: `evt-fu-${fu.followup_id}`,
          type: 'FOLLOW_UP',
          title: 'Follow-Up Scheduled',
          date: fu.followup_date,
          time: '10:00:00',
          doctor_name: appt.doctor_name,
          doctor_specialization: appt.doctor_specialization,
          status: fu.status,
          summary: fu.reason,
          details: {
            followup_id: fu.followup_id
          }
        });
      });
    }
  });

  // Sort events chronologically descending
  events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return {
    patient: profile.patient,
    timeline: events
  };
};

/**
 * 4. CONSULTATION SUMMARY (SINGLE PRINTABLE REPORT)
 */
export const getConsultationSummary = async (appointmentId) => {
  const appt = await getAppointmentById(appointmentId);
  if (!appt) {
    const err = new Error('Appointment not found');
    err.statusCode = 404;
    throw err;
  }

  const patient = appt.patient_id ? await getPatientById(appt.patient_id) : null;

  const [assessment, note, carePlansRes, rxRes, fuRes] = await Promise.all([
    getAssessmentByAppointmentId(appointmentId),
    getClinicalNotesByAppointmentId(appointmentId),
    getCarePlans({ limit: 100 }),
    getPrescriptions({ limit: 100 }),
    getFollowUps({ limit: 100 })
  ]);

  const carePlan = (carePlansRes.data || []).find(c => c.appointment_id === appointmentId) || null;
  const prescriptions = (rxRes.data || []).filter(p => p.appointment_id === appointmentId);
  const followUps = (fuRes.data || []).filter(f => f.appointment_id === appointmentId);

  return {
    appointment: {
      appointment_id: appt.appointment_id,
      date: appt.appointment_date,
      time: appt.appointment_time,
      status: appt.status,
      consultation_status: appt.consultation_status || 'Pending',
      notes: appt.notes
    },
    patient: patient ? {
      patient_id: patient.patient_id,
      full_name: patient.full_name,
      age: calculateAge(patient.date_of_birth),
      gender: patient.gender,
      phone_number: patient.phone_number,
      email: patient.email
    } : { full_name: appt.patient_name || 'Unknown Patient' },
    doctor: {
      doctor_id: appt.doctor_id,
      full_name: appt.doctor_name || 'Unknown Doctor',
      specialization: appt.doctor_specialization || 'General'
    },
    assessment: assessment || null,
    clinical_note: note || null,
    care_plan: carePlan || null,
    prescriptions,
    follow_ups: followUps
  };
};

/**
 * 5. WORKFLOW PROGRESS TRACKER (PERCENTAGE CALCULATOR)
 */
export const getWorkflowProgress = async (appointmentId) => {
  const summary = await getConsultationSummary(appointmentId);

  const steps = [
    { name: 'Appointment Scheduled', completed: true, status: 'Completed' },
    { name: 'Assessment', completed: !!summary.assessment, status: summary.assessment ? 'Completed' : 'Pending' },
    { name: 'Clinical Notes', completed: !!summary.clinical_note, status: summary.clinical_note ? 'Completed' : 'Pending' },
    { name: 'Care Plan', completed: !!summary.care_plan, status: summary.care_plan ? 'Completed' : 'Pending' },
    { name: 'Prescriptions & Follow-up', completed: (summary.prescriptions.length > 0 || summary.follow_ups.length > 0), status: (summary.prescriptions.length > 0 || summary.follow_ups.length > 0) ? 'Completed' : 'Optional' }
  ];

  const completedCount = steps.filter(s => s.completed).length;
  const progressPercentage = Math.min(100, Math.round((completedCount / steps.length) * 100));

  return {
    appointment_id: appointmentId,
    progressPercentage,
    steps,
    currentStage: summary.appointment.consultation_status || 'Pending'
  };
};
