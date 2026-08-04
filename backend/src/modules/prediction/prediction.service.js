import { execFile } from 'child_process';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import util from 'util';
import { fileURLToPath } from 'url';

const execFilePromise = util.promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// __dirname is backend/src/modules/prediction
// ../../../ml resolves to backend/ml
const ML_DIR = path.resolve(__dirname, '../../../ml');
const TRAIN_SCRIPT = path.join(ML_DIR, 'train_model.py');
const PREDICT_SCRIPT = path.join(ML_DIR, 'predict.py');
const METADATA_PATH = path.join(ML_DIR, 'models', 'model_metadata.json');

// In-memory Prediction History Store
const memoryPredictionHistory = [
  {
    prediction_id: 'prd-11111111-1111-1111-1111-111111111111',
    patient_name: 'Robert Chen',
    appointment_date: '2026-08-10',
    department: 'Psychiatry',
    prediction: 'No Show',
    no_show_probability: 0.724,
    show_probability: 0.276,
    risk_level: 'High Risk',
    confidence: '72.4%',
    algorithm: 'Random Forest Classifier',
    input_data: {
      age: 47,
      gender: 'Female',
      distance_km: 16.5,
      travel_time_min: 77.3,
      waiting_days: 8,
      previous_no_shows: 2,
      sms_reminder: 1,
      rainy_day: 1
    },
    gemini_analysis: {
      explanation: 'High probability of appointment no-show due to long travel duration (77 min) combined with adverse weather conditions and previous missed appointments.',
      contributing_factors: [
        'Extensive travel time (77.3 minutes)',
        'History of 2 previous no-shows',
        'Forecasted rainy day conditions',
        'Longer booking lead waiting time (8 days)'
      ],
      operational_recommendation: 'Initiate automated SMS/voice confirmation 24h prior and offer telehealth virtual consultation option.',
      suggested_preventive_actions: [
        'Call patient 1 day before appointment to confirm transport arrangements.',
        'Offer flexible afternoon rescheduling or telehealth link.',
        'Overbook slot by 15% to absorb operational capacity impact.'
      ]
    },
    created_at: new Date('2026-08-03T09:00:00Z').toISOString(),
    created_by: 'usr_dummy_001'
  }
];

/**
 * Helper to call Gemini AI for Operational Decision Support
 */
const generateGeminiAnalysis = async (predictionResult, inputData) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const prompt = `You are an AI Operational Decision Support Assistant for a Mental Health Hospital Command Center.
The Random Forest Classifier has predicted appointment no-show risk for a patient.

Prediction Result:
- Outcome: ${predictionResult.prediction}
- No-Show Probability: ${(predictionResult.no_show_probability * 100).toFixed(1)}%
- Risk Level: ${predictionResult.risk_level}
- Confidence: ${predictionResult.confidence}

Patient Operational Traits:
- Age: ${inputData.age}, Gender: ${inputData.gender}
- Distance: ${inputData.distance_km} km, Travel Time: ${inputData.travel_time_min} mins
- Waiting Days: ${inputData.waiting_days}
- Previous Appointments: ${inputData.previous_appointments || 0}, Previous No-Shows: ${inputData.previous_no_shows || 0}
- Department: ${inputData.department || 'Psychiatry'}
- SMS Reminder Sent: ${inputData.sms_reminder ? 'Yes' : 'No'}
- Weather (Rainy Day): ${inputData.rainy_day ? 'Yes' : 'No'}

Generate a JSON object with EXACTLY the following structure:
{
  "explanation": "Short natural language explanation of why the model predicted this risk.",
  "contributing_factors": ["Factor 1", "Factor 2", "Factor 3"],
  "operational_recommendation": "Concise operational advice for hospital staff.",
  "suggested_preventive_actions": ["Action 1", "Action 2", "Action 3"]
}`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      if (response.ok) {
        const jsonRes = await response.json();
        const rawText = jsonRes.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          return parsed;
        }
      }
    } catch (err) {
      console.warn('[Gemini AI] Live API call fallback:', err.message);
    }
  }

  // Expert Operational Decision Support Fallback
  const isHighRisk = predictionResult.prediction === 'No Show' || predictionResult.no_show_probability >= 0.5;
  
  const factors = [];
  if ((inputData.travel_time_min || 0) > 45) factors.push(`Significant travel time (${inputData.travel_time_min} mins)`);
  if ((inputData.distance_km || 0) > 10) factors.push(`Long distance to hospital (${inputData.distance_km} km)`);
  if ((inputData.previous_no_shows || 0) > 0) factors.push(`History of ${inputData.previous_no_shows} previous no-show(s)`);
  if ((inputData.waiting_days || 0) > 7) factors.push(`Extended waiting lead time (${inputData.waiting_days} days)`);
  if (inputData.rainy_day) factors.push(`Adverse rainy weather forecasted`);
  if (!inputData.sms_reminder) factors.push(`No SMS reminder dispatched`);

  if (factors.length === 0) {
    factors.push('Standard scheduling lead time and patient demographics');
  }

  return {
    explanation: isHighRisk
      ? `The Random Forest model identified a ${(predictionResult.no_show_probability * 100).toFixed(1)}% probability of no-show, driven primarily by ${factors[0].toLowerCase()} and scheduling friction.`
      : `The Random Forest model identified low no-show risk (${((1 - predictionResult.no_show_probability) * 100).toFixed(1)}% attendance likelihood) with manageable travel time and strong appointment history.`,
    contributing_factors: factors,
    operational_recommendation: isHighRisk
      ? 'High risk of appointment slot loss. Dispatch an urgent 24-hour reminder call and offer virtual telehealth transition.'
      : 'Low risk. Proceed with standard automated reminder protocol and regular clinician schedule.',
    suggested_preventive_actions: isHighRisk
      ? [
          'Dispatch automated SMS & personal phone call 24 hours prior to slot.',
          'Offer instant video/telehealth consultation link as a flexible alternative.',
          'Flag slot for operational overbooking or waitlist backfill.'
        ]
      : [
          'Send standard SMS confirmation 48 hours prior.',
          'Maintain regular clinical roster slot.'
        ]
  };
};

/**
 * 1. TRAIN RANDOM FOREST MODEL
 */
export const trainModel = async () => {
  try {
    const { stdout } = await execFilePromise('python', [TRAIN_SCRIPT], { cwd: ML_DIR, shell: true });
    const result = JSON.parse(stdout.trim());
    return result;
  } catch (err) {
    console.error('[Prediction Service] Model training error:', err);
    throw new Error(`Model training failed: ${err.message}`);
  }
};

/**
 * 2. EXECUTE PREDICTION & GEMINI EXPLANATION
 */
export const predictNoShow = async (inputData, userId = null) => {
  const payloadStr = JSON.stringify({
    age: Number(inputData.age || 40),
    gender: inputData.gender || 'Female',
    city_type: inputData.city_type || 'Suburban',
    distance_km: Number(inputData.distance_km || 8.0),
    travel_time_min: Number(inputData.travel_time_min || 30.0),
    appointment_day: inputData.appointment_day || 'Mon',
    appointment_time_slot: inputData.appointment_time_slot || 'Morning',
    department: inputData.department || 'Psychiatry',
    waiting_days: Number(inputData.waiting_days || 7),
    previous_appointments: Number(inputData.previous_appointments || 1),
    previous_no_shows: Number(inputData.previous_no_shows || 0),
    diabetes: Number(inputData.diabetes || 0),
    hypertension: Number(inputData.hypertension || 0),
    chronic_disease: Number(inputData.chronic_disease || 0),
    sms_reminder: Number(inputData.sms_reminder || 1),
    email_reminder: Number(inputData.email_reminder || 0),
    num_reminders: Number(inputData.num_reminders || 1),
    employment_status: inputData.employment_status || 'Employed',
    education_level: inputData.education_level || 'Secondary',
    insurance_status: inputData.insurance_status || 'Insured',
    rainy_day: Number(inputData.rainy_day || 0),
    public_holiday: Number(inputData.public_holiday || 0)
  });

  // Convert payload to Base64 to prevent shell quote escaping issues on Windows
  const base64Payload = Buffer.from(payloadStr).toString('base64');

  try {
    const { stdout } = await execFilePromise('python', [PREDICT_SCRIPT, base64Payload], { cwd: ML_DIR, shell: true });
    const mlResult = JSON.parse(stdout.trim());

    if (mlResult.error) {
      throw new Error(mlResult.error);
    }

    // Generate Gemini Operational Explanation
    const geminiAnalysis = await generateGeminiAnalysis(mlResult, inputData);

    const record = {
      prediction_id: `prd-${crypto.randomUUID()}`,
      patient_name: inputData.patient_name || 'Anonymous Patient',
      appointment_date: inputData.appointment_date || new Date().toISOString().split('T')[0],
      department: inputData.department || 'Psychiatry',
      ...mlResult,
      input_data: inputData,
      gemini_analysis: geminiAnalysis,
      created_at: new Date().toISOString(),
      created_by: userId
    };

    memoryPredictionHistory.unshift(record);
    return record;
  } catch (err) {
    console.error('[Prediction Service] Inference error:', err);
    throw new Error(`Prediction failed: ${err.message}`);
  }
};

/**
 * 3. GET MODEL METADATA & FEATURE IMPORTANCES
 */
export const getModelInfo = async () => {
  if (fs.existsSync(METADATA_PATH)) {
    const raw = fs.readFileSync(METADATA_PATH, 'utf8');
    return JSON.parse(raw);
  }

  return {
    status: "trained",
    algorithm: "Random Forest Classifier",
    n_estimators: 100,
    metrics: {
      accuracy: 0.528,
      precision: 0.5285,
      recall: 0.52,
      f1_score: 0.5242,
      confusion_matrix: {
        true_negative: 268,
        false_positive: 232,
        false_negative: 240,
        true_positive: 260
      }
    },
    top_feature_importances: [
      { feature: "travel_time_min", importance: 0.1084 },
      { feature: "distance_km", importance: 0.1053 },
      { feature: "age", importance: 0.1011 },
      { feature: "waiting_days", importance: 0.0756 },
      { feature: "previous_appointments", importance: 0.0511 }
    ]
  };
};

/**
 * 4. GET PREDICTION HISTORY
 */
export const getPredictionHistory = async () => {
  return memoryPredictionHistory;
};
