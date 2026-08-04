import os
import sys
import json
import joblib
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    dataset_path = os.path.join(base_dir, 'dataset', 'healthcare_noshows.csv')
    if not os.path.exists(dataset_path):
        dataset_path = os.path.join(base_dir, 'dataset', 'hospital_appointment_no_show_5000.csv')
    if not os.path.exists(dataset_path):
        dataset_path = os.path.abspath(os.path.join(base_dir, '..', '..', 'healthcare_noshows.csv'))

    models_dir = os.path.join(base_dir, 'models')
    os.makedirs(models_dir, exist_ok=True)

    model_file = os.path.join(models_dir, 'model.joblib')
    preprocessor_file = os.path.join(models_dir, 'preprocessor.joblib')
    metadata_file = os.path.join(models_dir, 'model_metadata.json')

    print(f"[Train] Loading dataset from: {dataset_path}", file=sys.stderr)
    df = pd.read_csv(dataset_path)

    # Detect dataset format and target
    if 'Showed_up' in df.columns:
        # 1 = No-Show / Missed, 0 = Show / Attended
        y = (df['Showed_up'] == False).astype(int)
    elif 'no_show' in df.columns:
        y = df['no_show'].astype(int)
    else:
        raise ValueError("Target column ('Showed_up' or 'no_show') not found in dataset")

    # Feature Engineering for Healthcare No-Shows dataset
    if 'Date.diff' in df.columns:
        waiting_days = np.maximum(0, df['Date.diff'])
    elif 'waiting_days' in df.columns:
        waiting_days = df['waiting_days']
    else:
        waiting_days = 0

    if 'AppointmentDay' in df.columns:
        appt_dt = pd.to_datetime(df['AppointmentDay'])
        appointment_day = appt_dt.dt.strftime('%a')
    elif 'appointment_day' in df.columns:
        appointment_day = df['appointment_day']
    else:
        appointment_day = 'Mon'

    age = df['Age'] if 'Age' in df.columns else (df['age'] if 'age' in df.columns else 40)
    gender = df['Gender'] if 'Gender' in df.columns else (df['gender'] if 'gender' in df.columns else 'F')
    scholarship = df['Scholarship'].astype(int) if 'Scholarship' in df.columns else 0
    hypertension = df['Hipertension'].astype(int) if 'Hipertension' in df.columns else (df['hypertension'].astype(int) if 'hypertension' in df.columns else 0)
    diabetes = df['Diabetes'].astype(int) if 'Diabetes' in df.columns else (df['diabetes'].astype(int) if 'diabetes' in df.columns else 0)
    alcoholism = df['Alcoholism'].astype(int) if 'Alcoholism' in df.columns else 0
    handcap = df['Handcap'].astype(int) if 'Handcap' in df.columns else 0
    sms_reminder = df['SMS_received'].astype(int) if 'SMS_received' in df.columns else (df['sms_reminder'].astype(int) if 'sms_reminder' in df.columns else 0)

    X = pd.DataFrame({
        'age': age,
        'gender': gender,
        'waiting_days': waiting_days,
        'appointment_day': appointment_day,
        'scholarship': scholarship,
        'hypertension': hypertension,
        'diabetes': diabetes,
        'alcoholism': alcoholism,
        'handcap': handcap,
        'sms_reminder': sms_reminder
    })

    num_cols = ['age', 'waiting_days', 'scholarship', 'hypertension', 'diabetes', 'alcoholism', 'handcap', 'sms_reminder']
    cat_cols = ['gender', 'appointment_day']

    num_pipeline = Pipeline([
        ('imputer', SimpleImputer(strategy='median'))
    ])

    cat_pipeline = Pipeline([
        ('imputer', SimpleImputer(strategy='most_frequent')),
        ('encoder', OneHotEncoder(handle_unknown='ignore', sparse_output=False))
    ])

    preprocessor = ColumnTransformer(transformers=[
        ('num', num_pipeline, num_cols),
        ('cat', cat_pipeline, cat_cols)
    ])

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    X_train_trans = preprocessor.fit_transform(X_train)
    X_test_trans = preprocessor.transform(X_test)

    # Benchmark Tuned Hyperparameters
    rf_model = RandomForestClassifier(
        criterion="gini",
        max_depth=10,
        min_samples_split=2,
        n_estimators=100,
        random_state=42,
        n_jobs=-1
    )

    rf_model.fit(X_train_trans, y_train)

    y_pred = rf_model.predict(X_test_trans)
    y_proba = rf_model.predict_proba(X_test_trans)[:, 1]

    acc = float(accuracy_score(y_test, y_pred))
    prec = float(precision_score(y_test, y_pred, zero_division=0))
    rec = float(recall_score(y_test, y_pred, zero_division=0))
    f1 = float(f1_score(y_test, y_pred, zero_division=0))
    auc = float(roc_auc_score(y_test, y_proba))
    cm = confusion_matrix(y_test, y_pred).tolist()

    # Extract feature importances
    cat_encoder = preprocessor.named_transformers_['cat'].named_steps['encoder']
    cat_feature_names = cat_encoder.get_feature_names_out(cat_cols).tolist()
    all_feature_names = num_cols + cat_feature_names

    importances = rf_model.feature_importances_
    feat_imp = [
        {"feature": name, "importance": round(float(imp), 4)}
        for name, imp in zip(all_feature_names, importances)
    ]
    feat_imp.sort(key=lambda x: x['importance'], reverse=True)

    # Save joblib artifacts
    joblib.dump(rf_model, model_file)
    joblib.dump(preprocessor, preprocessor_file)

    report = {
        "status": "success",
        "algorithm": "Tuned Random Forest Classifier",
        "dataset": "healthcare_noshows.csv",
        "total_samples": len(df),
        "train_samples": len(X_train),
        "test_samples": len(X_test),
        "hyperparameters": {
            "criterion": "gini",
            "max_depth": 10,
            "min_samples_split": 2,
            "n_estimators": 100,
            "random_state": 42
        },
        "metrics": {
            "accuracy": round(acc, 4),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1_score": round(f1, 4),
            "roc_auc": round(auc, 4),
            "confusion_matrix": {
                "true_negative": cm[0][0],
                "false_positive": cm[0][1],
                "false_negative": cm[1][0],
                "true_positive": cm[1][1]
            }
        },
        "top_feature_importances": feat_imp[:10],
        "model_path": model_file,
        "preprocessor_path": preprocessor_file,
        "trained_at": pd.Timestamp.now().isoformat()
    }

    with open(metadata_file, 'w') as f:
        json.dump(report, f, indent=2)

    print(json.dumps(report))

if __name__ == '__main__':
    main()
