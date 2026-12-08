
import { Eye, EyeOff, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/FormControls';
import { firebaseAuthService } from '@/services/firebase/authService';
import { firestoreService } from '@/services/firebase/firestoreService';
import type { UserRole } from '@/types/complaint';
import { cn } from '@/utils/cn';

export function LoginPage() {
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>('citizen');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRolePick = (nextRole: UserRole) => {
    setRole(nextRole);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);

    try {
      const credential = await firebaseAuthService.signIn({
        email: email.trim(),
        password,
      });

      const profile = await firestoreService.getUserProfile(
        credential.user.uid,
      );

      if (!profile) {
        await firebaseAuthService.signOutUser();
        setError('Your user profile was not found. Please contact support.');
        return;
      }

      if (profile.role !== role) {
        await firebaseAuthService.signOutUser();
        setError(
          `This account does not have the ${role === 'admin' ? 'Municipal Admin' : 'Citizen'} role.`,
        );
        return;
      }

      navigate(profile.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      const errorCode = (err as { code?: string })?.code;

      if (
        errorCode === 'auth/invalid-credential' ||
        errorCode === 'auth/user-not-found' ||
        errorCode === 'auth/wrong-password'
      ) {
        setError('Incorrect email or password. Please try again.');
      } else if (errorCode === 'auth/too-many-requests') {
        setError('Too many attempts. Please try again later.');
      } else if (errorCode === 'permission-denied') {
        setError('Unable to access your profile. Please check Firestore security rules.');
      } else {
        setError(
          err instanceof Error ? err.message : 'Sign in failed. Please try again.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PublicNavbar />

      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-12 sm:px-6">
        <div className="grid w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          <div className="bg-[#172554] p-8 text-white lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <BrandLogo to="/" theme="dark" subtitle="Unified Civic Access" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Welcome back to CivicPulse
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Sign in as a resident to track neighborhood reports or enter the
                  municipal command console to dispatch crews.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs text-slate-300 space-y-2">
              <p className="font-semibold text-blue-400">Firebase Authentication</p>
              <p>
                Your account is securely authenticated using Firebase.
                Access is determined by your registered account role.
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-10 lg:col-span-7">
            <h2 className="text-xl font-bold text-slate-900">
              Sign in to your account
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select your workspace and enter your registered credentials.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => handleRolePick('citizen')}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer',
                  role === 'citizen'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900',
                )}
              >
                <User className="h-4 w-4 text-blue-600" aria-hidden="true" />
                Citizen
              </button>

              <button
                type="button"
                onClick={() => handleRolePick('admin')}
                className={cn(
                  'flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer',
                  role === 'admin'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900',
                )}
              >
                <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
                Municipal Admin
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="relative">
                <Input
                  id="login-email"
                  type="email"
                  label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="pl-9"
                  required
                />
                <Mail
                  className="pointer-events-none absolute left-3 top-[34px] h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
              </div>

              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-9 pr-10"
                  required
                />
                <Lock
                  className="pointer-events-none absolute left-3 top-[34px] h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-[33px] text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={submitting}
                className="w-full"
              >
                Sign in to {role === 'admin' ? 'Admin Console' : 'Citizen Portal'}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              New resident?{' '}
              <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
                Create a CivicPulse account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
