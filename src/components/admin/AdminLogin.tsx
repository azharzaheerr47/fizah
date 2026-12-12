import { useEffect, useState } from 'react';
import { Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import type { AdminUserProfile } from '../../types/shop';
import { BrandLogo } from '../BrandLogo';
import { adminFetch, type AdminSystemStatus } from './adminApi';

interface AdminLoginProps {
  forcedPasswordChangeUser?: AdminUserProfile | null;
  onAuthenticated: (user: AdminUserProfile) => void;
  onBackToStore: () => void;
}

export function AdminLogin({
  forcedPasswordChangeUser,
  onAuthenticated,
  onBackToStore,
}: AdminLoginProps) {
  const [viewMode, setViewMode] = useState<'loading' | 'login' | 'setup' | 'forgot' | 'reset'>('loading');
  const [statusMeta, setStatusMeta] = useState<AdminSystemStatus | null>(null);

  const [email, setEmail] = useState('');
  const [name, setName] = useState('Fizah Studio Admin');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Reset / Force Change fields
  const [resetToken, setResetToken] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (forcedPasswordChangeUser) return;
    let active = true;
    adminFetch<{
      configured?: boolean;
      mode?: 'setup' | 'login';
      suggestedEmail?: string;
      databaseEngine?: 'mongodb' | 'sqlite';
      cloudinaryConfigured?: boolean;
      redisConfigured?: boolean;
    }>('/api/admin/auth/status')
      .then(({ data }) => {
        if (!active) return;
        setViewMode(data.mode === 'setup' ? 'setup' : 'login');
        const suggested = data.suggestedEmail || 'fizah14@gmail.com';
        setEmail((prev) => prev || suggested);
        if (data.databaseEngine) {
          setStatusMeta({
            databaseEngine: data.databaseEngine,
            cloudinaryConfigured: Boolean(data.cloudinaryConfigured),
            redisConfigured: Boolean(data.redisConfigured),
          });
        }
      })
      .catch(() => {
        if (active) setViewMode('login');
      });
    return () => {
      active = false;
    };
  }, [forcedPasswordChangeUser]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMsg(null);
    setBusy(true);
    try {
      const { ok, status, data } = await adminFetch<{ user?: AdminUserProfile; error?: string }>(
        '/api/admin/login',
        {
          method: 'POST',
          body: JSON.stringify({ email: email.trim(), password, rememberMe }),
        }
      );
      if (!ok || !data.user) {
        if (data.error) {
          setError(data.error);
        } else if (status === 404 || status >= 500) {
          setError(`Admin API returned HTTP ${status}. Please ensure the backend and database environment variables are deployed.`);
        } else {
          setError('Invalid email or password.');
        }
        return;
      }
      setPassword('');
      onAuthenticated(data.user);
    } catch {
      setError('Unable to reach server. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const { ok, status, data } = await adminFetch<{
        user?: AdminUserProfile;
        error?: string;
      }>('/api/admin/setup', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim() || 'Fizah Studio Admin',
          password,
        }),
      });
      if (!ok || !data.user) {
        setError(data.error || 'Setup failed.');
        if (status === 409) setViewMode('login');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      onAuthenticated(data.user);
    } catch {
      setError('Network error during initial setup.');
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMsg(null);
    setBusy(true);
    try {
      const { ok, data } = await adminFetch<{ message?: string; error?: string }>(
        '/api/admin/forgot-password',
        {
          method: 'POST',
          body: JSON.stringify({ email: email.trim() }),
        }
      );
      if (!ok) {
        setError(data.error || 'Unable to process reset request.');
        return;
      }
      setInfoMsg(
        data.message || 'If that email belongs to an admin account, reset instructions were generated.'
      );
      setViewMode('reset');
    } catch {
      setError('Network error requesting reset.');
    } finally {
      setBusy(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMsg(null);
    setBusy(true);
    try {
      const { ok, data } = await adminFetch<{ message?: string; error?: string }>(
        '/api/admin/reset-password',
        {
          method: 'POST',
          body: JSON.stringify({
            email: email.trim(),
            token: resetToken.trim(),
            newPassword,
          }),
        }
      );
      if (!ok) {
        setError(data.error || 'Unable to reset password.');
        return;
      }
      setInfoMsg(data.message || 'Password updated. Please sign in.');
      setResetToken('');
      setNewPassword('');
      setViewMode('login');
    } catch {
      setError('Network error resetting password.');
    } finally {
      setBusy(false);
    }
  };

  const handleForceChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const { ok, data } = await adminFetch<{
        user?: AdminUserProfile;
        error?: string;
      }>('/api/admin/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });
      if (!ok || !data.user) {
        setError(data.error || 'Could not update password.');
        return;
      }
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onAuthenticated(data.user);
    } catch {
      setError('Network error changing password.');
    } finally {
      setBusy(false);
    }
  };

  if (forcedPasswordChangeUser) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-8 shadow-sm">
          <div className="flex justify-center">
            <BrandLogo showTagline />
          </div>
          <div className="mt-6 text-center">
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E6EA] text-[#76546A]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold text-[#30262B]">
              Update Temporary Password
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#5C4A54]">
              Signed in as <strong>{forcedPasswordChangeUser.email}</strong>. Please replace your bootstrap password with a personal password before accessing the dashboard.
            </p>
          </div>

          <form onSubmit={handleForceChangePassword} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs font-medium text-[#30262B]">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="force-curr-pass" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Current Password
              </label>
              <input
                id="force-curr-pass"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <div>
              <label htmlFor="force-new-pass" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                New Password (min 8 chars)
              </label>
              <input
                id="force-new-pass"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <div>
              <label htmlFor="force-confirm-pass" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Confirm New Password
              </label>
              <input
                id="force-confirm-pass"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#76546A] py-3 text-sm font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
            >
              {busy ? 'Updating Password...' : 'Save Password & Open Store Manager'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-[#EBDCE1] bg-white p-8 shadow-sm">
        <div className="flex justify-center">
          <BrandLogo showTagline />
        </div>

        <div className="mt-6 text-center">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E6EA] text-[#76546A]">
            {viewMode === 'forgot' || viewMode === 'reset' ? (
              <KeyRound className="h-5 w-5" />
            ) : (
              <Lock className="h-5 w-5" />
            )}
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-wide text-[#30262B] sm:text-3xl">
            FIZAH.KNITS ADMIN PANEL
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#5C4A54]">
            {viewMode === 'setup'
              ? 'First-run setup: create your administrator credentials to unlock the store panel.'
              : viewMode === 'forgot'
              ? 'Request a secure password reset token for your administrator email.'
              : viewMode === 'reset'
              ? 'Enter your reset token and choose a new administrator password.'
              : 'Welcome back! Sign in to manage your store.'}
          </p>
        </div>

        {viewMode === 'loading' ? (
          <p className="mt-8 text-center text-xs text-[#5C4A54]">Checking studio security status...</p>
        ) : viewMode === 'setup' ? (
          <form onSubmit={handleSetup} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs font-medium text-[#30262B]">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="setup-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Admin Name
              </label>
              <input
                id="setup-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <div>
              <label htmlFor="setup-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Email Address
              </label>
              <input
                id="setup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="fizah14@gmail.com"
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <div>
              <label htmlFor="setup-password" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Password (min 8 chars)
              </label>
              <div className="relative mt-1.5">
                <input
                  id="setup-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] py-2.5 pl-4 pr-10 text-sm text-[#30262B]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#76546A]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="setup-confirm" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Confirm Password
              </label>
              <input
                id="setup-confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#76546A] py-3 text-sm font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
            >
              {busy ? 'Creating Account...' : 'Create Admin Account & Sign In'}
            </button>
          </form>
        ) : viewMode === 'forgot' ? (
          <form onSubmit={handleForgotPassword} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs font-medium text-[#30262B]">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="forgot-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Admin Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#76546A] py-3 text-sm font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
            >
              {busy ? 'Requesting...' : 'Request Reset Token'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('login')}
              className="w-full text-center text-xs font-medium text-[#76546A] hover:underline"
            >
              Back to Sign In
            </button>
          </form>
        ) : viewMode === 'reset' ? (
          <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
            {infoMsg && (
              <div className="rounded-xl border border-[#DCD2F0] bg-[#F5E6EA] px-3.5 py-2.5 text-xs text-[#30262B]">
                {infoMsg}
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs font-medium text-[#30262B]">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="reset-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <div>
              <label htmlFor="reset-token" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Reset Token
              </label>
              <input
                id="reset-token"
                type="text"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <div>
              <label htmlFor="reset-newpass" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                New Password (min 8 chars)
              </label>
              <input
                id="reset-newpass"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B]"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#76546A] py-3 text-sm font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
            >
              {busy ? 'Resetting...' : 'Reset Password'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('login')}
              className="w-full text-center text-xs font-medium text-[#76546A] hover:underline"
            >
              Back to Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {infoMsg && (
              <div className="rounded-xl border border-[#DCD2F0] bg-[#F5E6EA] px-3.5 py-2.5 text-xs text-[#30262B]">
                {infoMsg}
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs font-medium text-[#30262B]">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="fizah14@gmail.com"
                required
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] py-2.5 pl-4 pr-10 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#76546A]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-[#5C4A54]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#76546A]"
                />
                <span>Remember me (7 days)</span>
              </label>
              <button
                type="button"
                onClick={() => setViewMode('forgot')}
                className="font-medium text-[#76546A] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#76546A] py-3 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] disabled:opacity-60"
            >
              {busy ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-[#F5E6EA] pt-4 text-center text-[11px] text-[#5C4A54]">
          {statusMeta && (
            <p className="mb-2">
              Database: {statusMeta.databaseEngine === 'mongodb' ? 'MongoDB Atlas' : 'Local SQLite'} · Cloudinary:{' '}
              {statusMeta.cloudinaryConfigured ? 'Connected' : 'Pending Secrets'}
            </p>
          )}
          <button
            type="button"
            onClick={onBackToStore}
            className="font-medium text-[#76546A] hover:underline"
          >
            Return to FIZAH.KNITS Boutique
          </button>
        </div>
      </div>
    </div>
  );
}
