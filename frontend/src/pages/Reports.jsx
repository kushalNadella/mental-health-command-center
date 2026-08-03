import React from 'react';
import { Card } from '../components/Card';
import { FileBarChart, Clock } from 'lucide-react';

export const Reports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <FileBarChart className="w-6 h-6 text-teal-400" />
          Analytics & Reports
        </h1>
        <p className="text-sm text-slate-400 mt-1">Operational analytics and compliance reports placeholder</p>
      </div>

      <Card>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="p-4 bg-slate-800/60 rounded-full text-slate-400 mb-3">
            <Clock className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200">Reporting Engine Module</h3>
          <p className="text-xs text-slate-400 max-w-md mt-1">
            Sprint 1 Foundation: Reporting engines and exported metrics are scheduled for upcoming sprints.
          </p>
        </div>
      </Card>
    </div>
  );
};
