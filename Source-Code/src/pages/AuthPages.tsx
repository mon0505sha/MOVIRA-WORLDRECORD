import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  getPasswordStrength,
  loginUser,
  requestPasswordResetCode,
  resetUserPassword,
  signUpUser,
  validateEmail,
  validateName,
  validatePassword,
  type AuthUser,
} from '../state/authStore';

export type AuthMode = 'login' | 'signup' | 'forgot';

interface AuthPagesProps {
  initialMode?: AuthMode;
  onAuthenticated: (user: AuthUser) => void;
  onContinueAsGuest: () => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({
  initialMode = 'login',
  onAuthenticated,
  onContinueAsGuest,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Forgot password state
  const [resetCodeSent, setResetCodeSent] = useState<string | null>(null);
  const [enteredCode, setEnteredCode] = useState('');
  const [resetSuccessMsg, setResetSuccessMsg] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setFieldErrors({});
    setFormError('');
    setPassword('');
    setConfirmPassword('');
    setResetCodeSent(null);
    setEnteredCode('');
    setResetSuccessMsg('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    const emailErr = validateEmail(email);
    if (emailErr) errors.email = emailErr;
    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    setFieldErrors(errors);
    setFormError('');
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    const res = await loginUser(email, password);
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    onAuthenticated(res.user);
  };

  const handleQuickDemoLogin = async () => {
    setSubmitting(true);
    setFormError('');
    setFieldErrors({});
    const res = await loginUser('dancer@movira.app', 'MoviraDance1');
    setSubmitting(false);
    if (res.ok) {
      onAuthenticated(res.user);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    if (nameErr) errors.name = nameErr;
    if (emailErr) errors.email = emailErr;
    if (passErr) errors.password = passErr;
    if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.';

    setFieldErrors(errors);
    setFormError('');
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    const res = await signUpUser(name, email, password);
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    onAuthenticated(res.user);
  };

  const handleSendResetCode = (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    if (emailErr) {
      setFieldErrors({ email: emailErr });
      return;
    }
    setFieldErrors({});
    setFormError('');
    const res = requestPasswordResetCode(email);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setResetCodeSent(res.code);
  };

  const handleCompleteReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (enteredCode.trim() !== resetCodeSent) {
      errors.code = 'Verification code does not match.';
    }
    const passErr = validatePassword(password);
    if (passErr) errors.password = passErr;
    if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.';

    setFieldErrors(errors);
    setFormError('');
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    const res = await resetUserPassword(email, password);
    setSubmitting(false);

    if (!res.ok) {
      setFormError(res.error);
      return;
    }

    setResetCodeSent(null);
    setEnteredCode('');
    setPassword('');
    setConfirmPassword('');
    setMode('login');
    setResetSuccessMsg('Password updated securely! Please sign in with your new password.');
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="page-scroll" style={{ paddingTop: 0, paddingLeft: 0, paddingRight: 0, paddingBottom: 32 }}>
      {/* Cultural Gradient Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #2B1A3D 0%, #7A1E2C 52%, #B83B2E 100%)',
          padding: '28px 20px 30px',
          color: '#ffffff',
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
          textAlign: 'center',
        }}
      >
        <img
          src="./movira-logo.png"
          alt="Movira logo"
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            objectFit: 'cover',
            border: '2px solid rgba(247, 198, 107, 0.7)',
            boxShadow: '0 10px 26px rgba(0,0,0,0.35)',
            marginBottom: 12,
          }}
        />
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, letterSpacing: 0.4 }}>
          {mode === 'login' && 'Welcome Back'}
          {mode === 'signup' && 'Join Movira Academy'}
          {mode === 'forgot' && 'Reset Password'}
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: 13, opacity: 0.88 }}>
          {mode === 'login' && 'Sign in to sync your folk dance mastery & journal'}
          {mode === 'signup' && 'Create your dancer profile with salted SHA-256 security'}
          {mode === 'forgot' && 'Verify your email and set a strong new password'}
        </p>
      </div>

      <div style={{ padding: '20px 18px 0' }}>
        {/* Mode Switcher Tabs */}
        {mode !== 'forgot' && (
          <div
            className="card"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              padding: 5,
              marginBottom: 16,
              borderRadius: 16,
            }}
          >
            <button
              type="button"
              className={`btn ${mode === 'login' ? 'btn-primary' : ''}`}
              style={{
                background: mode === 'login' ? 'var(--primary)' : 'transparent',
                color: mode === 'login' ? '#ffffff' : 'var(--text-muted)',
                padding: '9px 12px',
              }}
              onClick={() => switchMode('login')}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`btn ${mode === 'signup' ? 'btn-primary' : ''}`}
              style={{
                background: mode === 'signup' ? 'var(--primary)' : 'transparent',
                color: mode === 'signup' ? '#ffffff' : 'var(--text-muted)',
                padding: '9px 12px',
              }}
              onClick={() => switchMode('signup')}
            >
              Create Account
            </button>
          </div>
        )}

        {resetSuccessMsg && (
          <div
            className="card"
            style={{
              padding: '12px 14px',
              marginBottom: 14,
              borderColor: 'var(--success)',
              background: 'rgba(46, 125, 50, 0.1)',
              color: 'var(--success)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <CheckCircle2 size={16} />
            <span>{resetSuccessMsg}</span>
          </div>
        )}

        {formError && (
          <div
            role="alert"
            className="card"
            style={{
              padding: '12px 14px',
              marginBottom: 14,
              borderColor: 'var(--danger)',
              background: 'rgba(198, 40, 40, 0.1)',
              color: 'var(--danger)',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {formError}
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form className="card" style={{ padding: 18 }} onSubmit={handleLoginSubmit} noValidate>
            <FieldInput
              label="Email Address"
              icon={<Mail size={16} />}
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="dancer@movira.app"
              error={fieldErrors.email}
            />

            <PasswordInput
              label="Password"
              value={password}
              onChange={setPassword}
              show={showPassword}
              onToggleShow={() => setShowPassword((s) => !s)}
              placeholder="Enter your password"
              error={fieldErrors.password}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
              <button
                type="button"
                onClick={() => switchMode('forgot')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary)',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: 10 }} disabled={submitting}>
              <ShieldCheck size={16} />
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>

            <button
              type="button"
              className="btn btn-tonal"
              style={{ width: '100%' }}
              disabled={submitting}
              onClick={handleQuickDemoLogin}
            >
              Quick Demo Sign In (dancer@movira.app)
            </button>
          </form>
        )}

        {/* SIGNUP FORM */}
        {mode === 'signup' && (
          <form className="card" style={{ padding: 18 }} onSubmit={handleSignUpSubmit} noValidate>
            <FieldInput
              label="Full Name"
              icon={<User size={16} />}
              type="text"
              value={name}
              onChange={setName}
              placeholder="Aarav Sharma"
              error={fieldErrors.name}
            />

            <FieldInput
              label="Email Address"
              icon={<Mail size={16} />}
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="dancer@movira.app"
              error={fieldErrors.email}
            />

            <PasswordInput
              label="Password"
              value={password}
              onChange={setPassword}
              show={showPassword}
              onToggleShow={() => setShowPassword((s) => !s)}
              placeholder="Min 8 chars, upper, lower & number"
              error={fieldErrors.password}
            />

            {password.length > 0 && (
              <div style={{ marginTop: -6, marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, marginBottom: 4 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Password strength</span>
                  <span style={{ color: strength.color }}>{strength.label}</span>
                </div>
                <div className="progress-track" style={{ height: 5 }}>
                  <div
                    className="progress-fill"
                    style={{ width: `${(strength.score / 3) * 100}%`, background: strength.color }}
                  />
                </div>
              </div>
            )}

            <PasswordInput
              label="Confirm Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              show={showConfirm}
              onToggleShow={() => setShowConfirm((s) => !s)}
              placeholder="Re-enter password"
              error={fieldErrors.confirmPassword}
            />

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }} disabled={submitting}>
              <ShieldCheck size={16} />
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <div className="card" style={{ padding: 18 }}>
            <button
              type="button"
              onClick={() => switchMode('login')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
                marginBottom: 12,
                padding: 0,
              }}
            >
              <ArrowLeft size={15} /> Back to Sign In
            </button>

            {!resetCodeSent ? (
              <form onSubmit={handleSendResetCode} noValidate>
                <FieldInput
                  label="Registered Email Address"
                  icon={<Mail size={16} />}
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="dancer@movira.app"
                  error={fieldErrors.email}
                />
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <KeyRound size={16} /> Send Verification Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleCompleteReset} noValidate>
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--primary-soft)',
                    color: 'var(--primary)',
                    fontSize: 12,
                    fontWeight: 700,
                    marginBottom: 14,
                  }}
                >
                  Verification code for {email}: <strong>{resetCodeSent}</strong>
                </div>

                <FieldInput
                  label="6-Digit Verification Code"
                  icon={<KeyRound size={16} />}
                  type="text"
                  value={enteredCode}
                  onChange={setEnteredCode}
                  placeholder="Enter 6-digit code"
                  error={fieldErrors.code}
                />

                <PasswordInput
                  label="New Password"
                  value={password}
                  onChange={setPassword}
                  show={showPassword}
                  onToggleShow={() => setShowPassword((s) => !s)}
                  placeholder="Min 8 chars, upper, lower & number"
                  error={fieldErrors.password}
                />

                <PasswordInput
                  label="Confirm New Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  show={showConfirm}
                  onToggleShow={() => setShowConfirm((s) => !s)}
                  placeholder="Re-enter new password"
                  error={fieldErrors.confirmPassword}
                />

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
                  <ShieldCheck size={16} /> {submitting ? 'Updating...' : 'Reset Password'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Guest Access Option */}
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button
            type="button"
            className="btn btn-outline"
            style={{ width: '100%' }}
            onClick={onContinueAsGuest}
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};

interface FieldInputProps {
  label: string;
  icon: React.ReactNode;
  type: string;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  error?: string;
}

const FieldInput: React.FC<FieldInputProps> = ({
  label,
  icon,
  type,
  value,
  onChange,
  placeholder,
  error,
}) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>{label}</label>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px',
        borderRadius: 12,
        background: 'var(--surface-alt)',
        border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
      }}
    >
      <span style={{ color: 'var(--text-muted)', display: 'flex' }}>{icon}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          color: 'var(--text)',
          fontSize: 14,
        }}
      />
    </div>
    {error && <div style={{ color: 'var(--danger)', fontSize: 11, fontWeight: 700, marginTop: 4 }}>{error}</div>}
  </div>
);

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  show: boolean;
  onToggleShow: () => void;
  placeholder: string;
  error?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  value,
  onChange,
  show,
  onToggleShow,
  placeholder,
  error,
}) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>{label}</label>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px',
        borderRadius: 12,
        background: 'var(--surface-alt)',
        border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
      }}
    >
      <span style={{ color: 'var(--text-muted)', display: 'flex' }}>
        <Lock size={16} />
      </span>
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          color: 'var(--text)',
          fontSize: 14,
        }}
      />
      <button
        type="button"
        onClick={onToggleShow}
        aria-label={show ? 'Hide password' : 'Show password'}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          display: 'flex',
          padding: 0,
        }}
      >
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
    {error && <div style={{ color: 'var(--danger)', fontSize: 11, fontWeight: 700, marginTop: 4 }}>{error}</div>}
  </div>
);
