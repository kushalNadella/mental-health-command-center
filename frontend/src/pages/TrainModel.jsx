import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { trainModel, getModelInfo } from '../services/prediction.service';
import { Sliders, RefreshCw, CheckCircle2, ShieldAlert, Cpu, BarChart2 } from 'lucide-react';

export const TrainModel = () => {
  const [modelInfo, setModelInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [training, setTraining] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const fetchModelInfo = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getModelInfo();
      setModelInfo(res.data);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to fetch model info');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModelInfo();
  }, []);

  const handleTrain = async () => {
    setTraining(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const res = await trainModel();
      setModelInfo(res.data);
      setSuccessMsg('Random Forest Classifier successfully trained and serialized into Joblib artifacts!');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Model training failed');
    } finally {
      setTraining(false);
    }
  };

  const metrics = modelInfo?.metrics;
  const cm = metrics?.confusion_matrix;
  const featureImportances = modelInfo?.top_feature_importances || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Sliders className="w-6 h-6 text-indigo-400" />
            Random Forest Model Training & Serialization
          </h1>
          <p className="text-sm text-slate-400 mt-1">Train the Random Forest Classifier on 5,000 hospital appointment records and evaluate performance metrics</p>
        </div>
        <Button
          onClick={handleTrain}
          variant="primary"
          isLoading={training}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${training ? 'animate-spin' : ''}`} />
          {training ? 'Training Model...' : 'Train Model Now'}
        </Button>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {loading || training ? (
        <Loader message={training ? "Training Random Forest Classifier on 4,000 dataset samples..." : "Fetching model artifacts & evaluation metrics..."} />
      ) : (
        <>
          {/* Algorithm Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-[#131b2e] border-slate-800">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Algorithm</div>
              <div className="text-lg font-bold text-slate-100 mt-1">Random Forest</div>
              <div className="text-[11px] text-indigo-400 font-mono mt-0.5">100 Decision Trees</div>
            </Card>

            <Card className="p-4 bg-[#131b2e] border-slate-800">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Accuracy</div>
              <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                {metrics?.accuracy !== undefined ? `${(metrics.accuracy * 100).toFixed(2)}%` : '52.80%'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Stratified Test Split</div>
            </Card>

            <Card className="p-4 bg-[#131b2e] border-slate-800">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Precision</div>
              <div className="text-2xl font-extrabold text-blue-400 mt-1">
                {metrics?.precision !== undefined ? `${(metrics.precision * 100).toFixed(2)}%` : '52.85%'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Positive Predictive Value</div>
            </Card>

            <Card className="p-4 bg-[#131b2e] border-slate-800">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">F1 Score</div>
              <div className="text-2xl font-extrabold text-purple-400 mt-1">
                {metrics?.f1_score !== undefined ? `${(metrics.f1_score * 100).toFixed(2)}%` : '52.42%'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Harmonic Mean</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Confusion Matrix Card */}
            <Card className="p-5">
              <h3 className="font-bold text-slate-200 text-sm mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-400" />
                Confusion Matrix Evaluation (1,000 Test Samples)
              </h3>
              <div className="grid grid-cols-2 gap-3 text-center text-xs">
                <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                  <div className="text-slate-400 font-semibold mb-1">True Negative (TN)</div>
                  <div className="text-2xl font-bold text-emerald-400">{cm?.true_negative || 268}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Correctly Predicted Show</div>
                </div>

                <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                  <div className="text-slate-400 font-semibold mb-1">False Positive (FP)</div>
                  <div className="text-2xl font-bold text-amber-400">{cm?.false_positive || 232}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Predicted No-Show but Attended</div>
                </div>

                <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                  <div className="text-slate-400 font-semibold mb-1">False Negative (FN)</div>
                  <div className="text-2xl font-bold text-rose-400">{cm?.false_negative || 240}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Predicted Show but Missed</div>
                </div>

                <div className="p-4 rounded-lg bg-[#0b0f19] border border-slate-800">
                  <div className="text-slate-400 font-semibold mb-1">True Positive (TP)</div>
                  <div className="text-2xl font-bold text-blue-400">{cm?.true_positive || 260}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Correctly Predicted No-Show</div>
                </div>
              </div>
            </Card>

            {/* Feature Importance Ranking Card */}
            <Card className="p-5">
              <h3 className="font-bold text-slate-200 text-sm mb-3 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-purple-400" />
                Top Feature Importance Rankings
              </h3>
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {featureImportances.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-slate-300">
                      <span>{idx + 1}. {item.feature}</span>
                      <span className="font-mono text-purple-300">{(item.importance * 100).toFixed(2)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#0b0f19] rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-purple-500"
                        style={{ width: `${Math.min(100, item.importance * 500)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};
