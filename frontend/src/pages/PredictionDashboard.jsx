import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';
import {
  BrainCircuit,
  Sparkles,
  Sliders,
  History,
  Cpu,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';

export const PredictionDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950 via-[#131b2e] to-indigo-950 border border-blue-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" /> AI Operations Decision Support Engine
          </div>
          <h1 className="text-2xl font-extrabold text-slate-100">
            Appointment No-Show Predictive Engine
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl mt-1">
            Machine learning operations framework utilizing Random Forest Classification to predict appointment no-show risks, optimize hospital scheduling capacity, and generate Gemini AI operational recommendations.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/predict')}
          className="flex items-center gap-2 shrink-0 py-3 px-5 text-sm"
        >
          <Zap className="w-4 h-4" /> Run Risk Prediction
        </Button>
      </div>

      {/* Operational Rules & Constraints Card */}
      <Card className="p-5 bg-[#0b0f19] border-blue-500/20">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" /> Operational & Ethical Constraints (Strict Problem Statement)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-300">
          <div className="p-3 rounded-lg bg-[#131b2e] border border-slate-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-100">Operational Focus</span>
              <p className="text-[11px] text-slate-400 mt-0.5">Predicts appointment attendance to prevent scheduling loss and capacity waste.</p>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#131b2e] border border-slate-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-100">Random Forest Classifier</span>
              <p className="text-[11px] text-slate-400 mt-0.5">Machine learning algorithm trained on 5,000 hospital appointment records.</p>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#131b2e] border border-slate-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-100">Gemini AI Explanations</span>
              <p className="text-[11px] text-slate-400 mt-0.5">Generates natural language explanations & operational guidance without overriding the model.</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Action Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Predict */}
        <Card
          className="p-5 cursor-pointer hover:border-blue-500/50 transition-all group"
          onClick={() => navigate('/predict')}
        >
          <div className="p-3 rounded-xl bg-blue-500/10 w-fit mb-3 text-blue-400 group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-100 text-sm flex items-center justify-between">
            Run Prediction
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Input patient traits and appointment lead time to predict no-show probability.
          </p>
        </Card>

        {/* Train Model */}
        <Card
          className="p-5 cursor-pointer hover:border-indigo-500/50 transition-all group"
          onClick={() => navigate('/train-model')}
        >
          <div className="p-3 rounded-xl bg-indigo-500/10 w-fit mb-3 text-indigo-400 group-hover:scale-110 transition-transform">
            <Sliders className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-100 text-sm flex items-center justify-between">
            Train Model
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Re-train Random Forest Classifier on the 5,000 hospital dataset and serialize Joblib artifacts.
          </p>
        </Card>

        {/* Prediction History */}
        <Card
          className="p-5 cursor-pointer hover:border-purple-500/50 transition-all group"
          onClick={() => navigate('/prediction-history')}
        >
          <div className="p-3 rounded-xl bg-purple-500/10 w-fit mb-3 text-purple-400 group-hover:scale-110 transition-transform">
            <History className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-100 text-sm flex items-center justify-between">
            Prediction History
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Review past risk predictions, probability scores, and Gemini AI recommendations.
          </p>
        </Card>

        {/* Model Info */}
        <Card
          className="p-5 cursor-pointer hover:border-teal-500/50 transition-all group"
          onClick={() => navigate('/model-info')}
        >
          <div className="p-3 rounded-xl bg-teal-500/10 w-fit mb-3 text-teal-400 group-hover:scale-110 transition-transform">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-100 text-sm flex items-center justify-between">
            Model Information
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-teal-400" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Inspect model hyperparameters, feature importance rankings, and confusion matrix.
          </p>
        </Card>
      </div>
    </div>
  );
};
