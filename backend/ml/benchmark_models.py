import os
import sys
import time
import json
import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler

# Classifiers
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import (
    RandomForestClassifier,
    ExtraTreesClassifier,
    GradientBoostingClassifier,
    AdaBoostClassifier,
    HistGradientBoostingClassifier
)

# Optional Classifiers
try:
    import xgboost as xgb
    XGBOOST_AVAILABLE = True
except ImportError:
    XGBOOST_AVAILABLE = False

try:
    import lightgbm as lgb
    LIGHTGBM_AVAILABLE = True
except ImportError:
    LIGHTGBM_AVAILABLE = False

try:
    import catboost as cb
    CATBOOST_AVAILABLE = True
except ImportError:
    CATBOOST_AVAILABLE = False

def run_benchmark():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    dataset_path = os.path.join(base_dir, 'dataset', 'healthcare_noshows.csv')
    if not os.path.exists(dataset_path):
        dataset_path = os.path.abspath(os.path.join(base_dir, '..', '..', 'healthcare_noshows.csv'))

    print(f"[Benchmark] Loading dataset: {dataset_path}")
    df = pd.read_csv(dataset_path)

    # Convert Showed_up: Show = 1, No Show = 0
    y = (df['Showed_up'] == True).astype(int)

    # Extract Day of Week from AppointmentDay
    df['AppointmentDay_dt'] = pd.to_datetime(df['AppointmentDay'])
    df['appointment_day'] = df['AppointmentDay_dt'].dt.strftime('%a')

    # Features
    X = pd.DataFrame({
        'age': df['Age'],
        'gender': df['Gender'],
        'waiting_days': np.maximum(0, df['Date.diff']),
        'appointment_day': df['appointment_day'],
        'scholarship': df['Scholarship'].astype(int),
        'hypertension': df['Hipertension'].astype(int),
        'diabetes': df['Diabetes'].astype(int),
        'alcoholism': df['Alcoholism'].astype(int),
        'handcap': df['Handcap'].astype(int),
        'sms_received': df['SMS_received'].astype(int)
    })

    num_cols = ['age', 'waiting_days', 'scholarship', 'hypertension', 'diabetes', 'alcoholism', 'handcap', 'sms_received']
    cat_cols = ['gender', 'appointment_day']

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

    cat_encoder = preprocessor.named_transformers_['cat'].named_steps['encoder']
    cat_feature_names = cat_encoder.get_feature_names_out(cat_cols).tolist()
    all_feature_names = num_cols + cat_feature_names

    models = {
        "Logistic Regression": LogisticRegression(random_state=42, max_iter=1000),
        "Decision Tree": DecisionTreeClassifier(random_state=42, max_depth=12),
        "Random Forest (Baseline)": RandomForestClassifier(n_estimators=100, max_depth=15, random_state=42, n_jobs=-1),
        "Extra Trees": ExtraTreesClassifier(n_estimators=100, max_depth=15, random_state=42, n_jobs=-1),
        "Gradient Boosting": GradientBoostingClassifier(n_estimators=100, random_state=42),
        "AdaBoost": AdaBoostClassifier(n_estimators=100, random_state=42),
        "HistGradientBoosting": HistGradientBoostingClassifier(random_state=42)
    }

    if XGBOOST_AVAILABLE:
        models["XGBoost"] = xgb.XGBClassifier(n_estimators=100, max_depth=6, random_state=42, eval_metric='logloss')

    if LIGHTGBM_AVAILABLE:
        models["LightGBM"] = lgb.LGBMClassifier(n_estimators=100, random_state=42)

    if CATBOOST_AVAILABLE:
        models["CatBoost"] = cb.CatBoostClassifier(iterations=100, random_state=42, verbose=0)

    results = []
    tree_feature_importances = {}

    print("[Benchmark] Evaluating models...")
    for name, model in models.items():
        t0 = time.time()
        model.fit(X_train_trans, y_train)
        train_time = time.time() - t0

        t1 = time.time()
        y_pred = model.predict(X_test_trans)
        y_proba = model.predict_proba(X_test_trans)[:, 1] if hasattr(model, 'predict_proba') else y_pred
        pred_time = time.time() - t1

        acc = float(accuracy_score(y_test, y_pred))
        prec = float(precision_score(y_test, y_pred, zero_division=0))
        rec = float(recall_score(y_test, y_pred, zero_division=0))
        f1 = float(f1_score(y_test, y_pred, zero_division=0))
        auc = float(roc_auc_score(y_test, y_proba))
        cm = confusion_matrix(y_test, y_pred).tolist()

        if hasattr(model, 'feature_importances_'):
            importances = model.feature_importances_
            feat_imp = [
                {"feature": fname, "importance": round(float(imp), 4)}
                for fname, imp in zip(all_feature_names, importances)
            ]
            feat_imp.sort(key=lambda x: x['importance'], reverse=True)
            tree_feature_importances[name] = feat_imp[:20]

        results.append({
            "model": name,
            "accuracy": round(acc, 4),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1_score": round(f1, 4),
            "roc_auc": round(auc, 4),
            "train_time_sec": round(train_time, 4),
            "pred_time_sec": round(pred_time, 4),
            "confusion_matrix": cm
        })

    # Sort results by Accuracy descending
    results.sort(key=lambda x: x['accuracy'], reverse=True)

    # Perform targeted GridSearchCV for Random Forest with n_jobs=1 to avoid process pool memory errors
    print("[Benchmark] Performing GridSearchCV for Random Forest...")
    rf_param_grid = {
        'n_estimators': [50, 100],
        'max_depth': [10, 15],
        'min_samples_split': [2, 5],
        'criterion': ['gini', 'entropy']
    }
    rf_base = RandomForestClassifier(random_state=42, n_jobs=2)
    grid_search = GridSearchCV(
        estimator=rf_base,
        param_grid=rf_param_grid,
        cv=3,
        scoring='accuracy',
        n_jobs=1
    )
    grid_search.fit(X_train_trans, y_train)

    best_rf = grid_search.best_estimator_
    y_pred_tuned = best_rf.predict(X_test_trans)
    y_proba_tuned = best_rf.predict_proba(X_test_trans)[:, 1]

    tuned_rf_metrics = {
        "best_params": grid_search.best_params_,
        "best_cv_accuracy": round(float(grid_search.best_score_), 4),
        "test_accuracy": round(float(accuracy_score(y_test, y_pred_tuned)), 4),
        "test_precision": round(float(precision_score(y_test, y_pred_tuned, zero_division=0)), 4),
        "test_recall": round(float(recall_score(y_test, y_pred_tuned, zero_division=0)), 4),
        "test_f1": round(float(f1_score(y_test, y_pred_tuned, zero_division=0)), 4),
        "test_roc_auc": round(float(roc_auc_score(y_test, y_proba_tuned)), 4)
    }

    report = {
        "model_leaderboard": results,
        "tuned_random_forest": tuned_rf_metrics,
        "feature_importances": tree_feature_importances
    }

    print(json.dumps(report, indent=2))

if __name__ == '__main__':
    run_benchmark()
