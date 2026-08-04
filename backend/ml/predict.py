import os
import sys
import json
import base64
import joblib
import pandas as pd

def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No input payload argument provided"}))
        sys.exit(1)

    input_arg = sys.argv[1]
    data = None

    # 1. Base64 decoding
    try:
        decoded_bytes = base64.b64decode(input_arg)
        decoded_str = decoded_bytes.decode('utf-8')
        data = json.loads(decoded_str)
    except Exception:
        pass

    # 2. Direct JSON parsing fallback
    if data is None:
        try:
            data = json.loads(input_arg)
        except Exception:
            pass

    # 3. Clean quotes fallback
    if data is None:
        try:
            cleaned = input_arg.replace("'", '"')
            data = json.loads(cleaned)
        except Exception as e:
            print(json.dumps({"error": f"Invalid JSON payload: {str(e)}"}))
            sys.exit(1)

    base_dir = os.path.dirname(os.path.abspath(__file__))
    models_dir = os.path.join(base_dir, 'models')
    model_file = os.path.join(models_dir, 'model.joblib')
    preprocessor_file = os.path.join(models_dir, 'preprocessor.joblib')

    if not os.path.exists(model_file) or not os.path.exists(preprocessor_file):
        print(json.dumps({
            "error": "Model or preprocessor artifact not found. Please train the model first."
        }))
        sys.exit(1)

    rf_model = joblib.load(model_file)
    preprocessor = joblib.load(preprocessor_file)

    # Normalize input record dict to DataFrame matching expected features
    records = data if isinstance(data, list) else [data]
    normalized_records = []
    for item in records:
        normalized_records.append({
            'age': float(item.get('age', item.get('Age', 40))),
            'gender': str(item.get('gender', item.get('Gender', 'F'))),
            'waiting_days': float(item.get('waiting_days', item.get('Date.diff', 7))),
            'appointment_day': str(item.get('appointment_day', item.get('AppointmentDay', 'Mon'))),
            'scholarship': int(item.get('scholarship', item.get('Scholarship', 0))),
            'hypertension': int(item.get('hypertension', item.get('Hipertension', 0))),
            'diabetes': int(item.get('diabetes', item.get('Diabetes', 0))),
            'alcoholism': int(item.get('alcoholism', item.get('Alcoholism', 0))),
            'handcap': int(item.get('handcap', item.get('Handcap', 0))),
            'sms_reminder': int(item.get('sms_reminder', item.get('SMS_received', 1)))
        })

    df = pd.DataFrame(normalized_records)

    # Transform input
    try:
        X_trans = preprocessor.transform(df)
    except Exception as e:
        print(json.dumps({"error": f"Preprocessing error: {str(e)}"}))
        sys.exit(1)

    preds = rf_model.predict(X_trans)
    probas = rf_model.predict_proba(X_trans)

    results = []
    for pred, proba in zip(preds, probas):
        no_show_prob = float(proba[1])
        prediction_label = "No Show" if pred == 1 else "Show"

        if no_show_prob >= 0.35:
            risk_level = "High Risk"
        elif no_show_prob >= 0.20:
            risk_level = "Medium Risk"
        else:
            risk_level = "Low Risk"

        confidence = round(max(proba) * 100, 2)

        results.append({
            "prediction": prediction_label,
            "no_show_probability": round(no_show_prob, 4),
            "show_probability": round(float(proba[0]), 4),
            "risk_level": risk_level,
            "confidence": f"{confidence}%",
            "algorithm": "Tuned Random Forest Classifier"
        })

    output = results[0] if isinstance(data, dict) else results
    print(json.dumps(output))

if __name__ == '__main__':
    main()
