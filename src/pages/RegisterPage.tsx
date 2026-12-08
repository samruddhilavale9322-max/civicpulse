import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/FormControls';
import { useCivicStore } from '@/hooks/useCivicStore';
import { WARDS } from '@/utils/formatters';

export function RegisterPage() {
  const navigate = useNavigate();
  const { registerDemoUser } = useCivicStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [ward, setWard] = useState<string>(WARDS[2]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreed) {
      setError('Please accept the civic reporting guidelines to continue.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      registerDemoUser(fullName, email, ward);
      setSubmitting(false);
      navigate('/dashboard');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PublicNavbar />

      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-12 sm:px-6">
        <div className="grid w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="bg-[#172554] p-8 text-white lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <BrandLogo to="/" theme="dark" subtitle="Resident Onboarding" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Join your neighborhood civic network
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Register once to submit geolocated service requests, endorse
                  local priorities, and receive instant repair updates.
                </p>
              </div>
              <ul className="space-y-3 pt-2 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>Direct department routing with tracking codes</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>Real-time timeline &amp; SLA countdown visibility</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>Ward-level community alert notifications</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-7">
            <h2 className="text-xl font-bold text-slate-900">
              Create your resident account
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill in your details below to enter the CivicPulse resident portal.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <Input
                id="reg-name"
                label="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Alvarez"
                required
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="reg-email"
                  type="email"
                  label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@civicmail.org"
                  required
                />
                <Select
                  id="reg-ward"
                  label="Primary neighborhood ward"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                >
                  {WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="reg-password"
                  type="password"
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  required
                />
                <Input
                  id="reg-confirm"
                  type="password"
                  label="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  required
                />
              </div>

              <label className="flex items-start gap-2.5 pt-1 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
                <span>
                  I agree to submit accurate civic issue descriptions for municipal
                  dispatch purposes.
                </span>
              </label>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={submitting}
                className="w-full"
              >
                Create Account &amp; Continue
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
