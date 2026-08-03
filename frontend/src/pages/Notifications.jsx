import React from 'react';
import { Card } from '../components/Card';
import { Bell, Clock } from 'lucide-react';

export const Notifications = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Bell className="w-6 h-6 text-amber-400" />
          Notifications & Alerts
        </h1>
        <p className="text-sm text-slate-400 mt-1">Real-time alert dispatch logs placeholder</p>
      </div>

      <Card>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="p-4 bg-slate-800/60 rounded-full text-slate-400 mb-3">
            <Clock className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200">Alert Center Module</h3>
          <p className="text-xs text-slate-400 max-w-md mt-1">
            Sprint 1 Foundation: Real-time notification services and Websocket alerts will be implemented in future modules.
          </p>
        </div>
      </Card>
    </div>
  );
};
