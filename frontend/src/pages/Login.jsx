import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  // If already authenticated, redirect to destination
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await login(email, password);
      setSuccessMsg(res?.message || 'Authentication successful! Redirecting...');
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 800);
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      if (err.response?.data?.errorType === 'CONFIGURATION_ERROR') {
        setErrorMsg('Supabase Environment Warning: Backend SUPABASE_URL or SUPABASE_ANON_KEY is missing or unconfigured in .env file.');
      } else {
        setErrorMsg(serverMessage || err.message || 'Invalid login credentials. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 border-slate-800 bg-[#131b2e]/95 shadow-2xl backdrop-blur-xl">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-blue-600/10 border border-blue-500/20 rounded-xl mb-3 text-blue-400">
            <Activity className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100">Console Authentication</h2>
          <p className="text-xs text-slate-400 mt-1">
            Mental Health Predictive Operations Command Center
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-lg text-xs font-medium mb-6 bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 rounded-lg text-xs font-medium mb-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Operator Email"
            type="email"
            placeholder="operator@commandcenter.health"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isSubmitting}
          />

          <Input
            label="Security Password"
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isSubmitting}
          />

          <Button type="submit" variant="primary" className="w-full py-2.5" isLoading={isSubmitting}>
            Authenticate with Supabase
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Sprint 2 Supabase Authentication Module &bull; Protected Access Only
          </p>
        </div>
      </Card>
    </div>
  );
};
