import os
import sys
import time
import json
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler

# Classifiers
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

# Try importing XGBoost
try:
    import xgboost as xgb
    XGBOOST_AVAILABLE = True
except ImportError:
    XGBOOST_AVAILABLE = False

def run_benchmark():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    dataset_path = os.path.join(base_dir, 'dataset', 'hospital_appointment_no_show_5000.csv')
    if not os.path.exists(dataset_path):
        dataset_path = os.path.abspath(os.path.join(base_dir, '..', '..', 'hospital_appointment_no_show_5000.csv'))

    df = pd.read_csv(dataset_path)

    y = df['no_show'].astype(int)
    X = df.drop(columns=['no_show', 'patient_id'], errors='ignore')

    num_cols = ['age', 'distance_km', 'travel_time_min', 'waiting_days', 'previous_appointments', 
                'previous_no_shows', 'diabetes', 'hypertension', 'chronic_disease', 
                'sms_reminder', 'email_reminder', 'num_reminders', 'rainy_day', 'public_holiday']
    
    cat_cols = ['gender', 'city_type', 'appointment_day', 'appointment_time_slot', 
                'department', 'employment_status', 'education_level', 'insurance_status']

    num_cols = [c for c in num_cols if c in X.columns]
    cat_cols = [c for c in cat_cols if c in X.columns]

    num_pipeline = Pipeline([
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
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

    # Feature names
    cat_encoder = preprocessor.named_transformers_['cat'].named_steps['encoder']
    cat_feature_names = cat_encoder.get_feature_names_out(cat_cols).tolist()
    all_feature_names = num_cols + cat_feature_names

    models = {
        "Logistic Regression": LogisticRegression(random_state=42, max_iter=1000),
        "Decision Tree": DecisionTreeClassifier(random_state=42, max_depth=10),
        "Random Forest (Baseline)": RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1),
        "Gradient Boosting": GradientBoostingClassifier(n_estimators=100, random_state=42)
    }

    if XGBOOST_AVAILABLE:
        models["XGBoost"] = xgb.XGBClassifier(n_estimators=100, random_state=42, eval_metric='logloss')
    else:
        print("[Note] XGBoost package not installed in environment, skipping XGBoost classifier.")

    results = []

    for name, model in models.items():
        # Measure Training Time
        start_train = time.time()
        model.fit(X_train_trans, y_train)
        train_time = time.time() - start_train

        # Measure Prediction Time
        start_pred = time.time()
        y_pred = model.predict(X_test_trans)
        y_proba = model.predict_proba(X_test_trans)[:, 1] if hasattr(model, 'predict_proba') else y_pred
        pred_time = time.time() - start_pred

        acc = float(accuracy_score(y_test, y_pred))
        prec = float(precision_score(y_test, y_pred, zero_division=0))
        rec = float(recall_score(y_test, y_pred, zero_division=0))
        f1 = float(f1_score(y_test, y_pred, zero_division=0))
        auc = float(roc_auc_score(y_test, y_proba))
        cm = confusion_matrix(y_test, y_pred).tolist()

        # Feature Importance if available
        feat_imp = []
        if hasattr(model, 'feature_importances_'):
            importances = model.feature_importances_
            feat_imp = [
                {"feature": fname, "importance": round(float(imp), 4)}
                for fname, imp in zip(all_feature_names, importances)
            ]
            feat_imp.sort(key=lambda x: x['importance'], reverse=True)
        elif name == "Logistic Regression":
            coefs = np.abs(model.coef_[0])
            feat_imp = [
                {"feature": fname, "importance": round(float(c), 4)}
                for fname, c in zip(all_feature_names, coefs)
            ]
            feat_imp.sort(key=lambda x: x['importance'], reverse=True)

        results.append({
            "model": name,
            "accuracy": round(acc, 4),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1_score": round(f1, 4),
            "roc_auc": round(auc, 4),
            "train_time_sec": round(train_time, 4),
            "pred_time_sec": round(pred_time, 4),
            "confusion_matrix": cm,
            "top_features": feat_imp[:5]
        })

    print(json.dumps(results, indent=2))

if __name__ == '__main__':
    run_benchmark()
