import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { loginUser } from '../services/auth.service';
import { Activity, Lock, Mail, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg(null);

    try {
      const res = await loginUser({ email, password });
      setResponseMsg({
        type: 'success',
        text: res.message || 'Login API call succeeded (Sprint 1 dummy response)'
      });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    } catch (err) {
      setResponseMsg({
        type: 'error',
        text: err.response?.data?.message || 'Login failed to connect to backend API'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <Card className="w-full max-w-md p-8 border-slate-800 bg-[#131b2e]/90 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-blue-600/10 border border-blue-500/20 rounded-xl mb-3 text-blue-400">
            <Activity className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100">Operator Login</h2>
          <p className="text-xs text-slate-400 mt-1">
            Mental Health Predictive Operations Command Center
          </p>
        </div>

        {responseMsg && (
          <div
            className={`p-3 rounded-lg text-xs font-medium mb-6 border ${
              responseMsg.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}
          >
            {responseMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            placeholder="operator@commandcenter.health"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Security Password"
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={loading}>
            Sign In to Console
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Sprint 1 Foundation Placeholder &bull; Authentication APIs configured
          </p>
        </div>
      </Card>
    </div>
  );
};
