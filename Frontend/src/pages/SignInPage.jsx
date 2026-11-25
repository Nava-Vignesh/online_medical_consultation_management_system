import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Eye, EyeOff, AlertCircle } from 'lucide-react';
import '../styles/landing.css';

const CREDENTIALS = {
  doctor: { email: 'doctor@hospital.com', password: 'password123', path: '/doctor/dashboard' },
  patient: { email: 'patient@example.com', password: 'password123', path: '/patient/dashboard' },
  admin: { email: 'admin@admin.com', password: 'password123', path: '/admin/dashboard' },
};

const ROLE_LABELS = {
  doctor: 'Doctor',
  patient: 'Patient',
  admin: 'Administrator',
};

export default function SignInPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const autofill = (r) => {
    setRole(r);
    setEmail(CREDENTIALS[r].email);
    setPassword(CREDENTIALS[r].password);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const cred = CREDENTIALS[role];
    if (email === cred.email && password === cred.password) {
      setLoading(true);
      setTimeout(() => navigate(cred.path), 600);
    } else {
      setError('Invalid email or password. Use the demo credentials below.');
    }
  };

  return (
    <div className="signin-page">
      {/* Left branding panel */}
      <div className="signin-left">
        <div className="signin-brand">
          <div className="signin-logo">
            <Stethoscope size={32} color="#fff" />
          </div>
          <h1 className="signin-brand-name">MedConsult</h1>
          <p className="signin-brand-tagline">Online Medical Consultation &amp; Management System</p>
        </div>
        <div className="signin-features">
          <div className="signin-feature-item">
            <span className="signin-feature-dot" />
            <span>Manage appointments &amp; in-person consultations</span>
          </div>
          <div className="signin-feature-item">
            <span className="signin-feature-dot" />
            <span>Patient medical records &amp; prescriptions</span>
          </div>
          <div className="signin-feature-item">
            <span className="signin-feature-dot" />
            <span>Diagnosis, certificates &amp; billing in one place</span>
          </div>
          <div className="signin-feature-item">
            <span className="signin-feature-dot" />
            <span>Administrative oversight for clinic management</span>
          </div>
        </div>
        <p className="signin-left-footer">© 2026 MedConsult. All rights reserved.</p>
      </div>

      {/* Right sign-in panel */}
      <div className="signin-right">
        <div className="signin-card">
          <div className="signin-card-header">
            <h2>Sign In</h2>
            <p>Access your portal below</p>
          </div>

          {/* Role tabs */}
          <div className="signin-role-tabs">
            {Object.keys(CREDENTIALS).map((r) => (
              <button
                key={r}
                className={`signin-role-tab${role === r ? ' active' : ''}`}
                onClick={() => { setRole(r); setError(''); }}
                type="button"
              >
                {ROLE_LABELS[r]}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="signin-form">
            <div className="signin-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                className="input-field"
                placeholder={CREDENTIALS[role].email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
              />
            </div>

            <div className="signin-field">
              <label htmlFor="password">Password</label>
              <div className="signin-password-wrap">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="signin-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="signin-error">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className={`btn btn-primary signin-submit${loading ? ' loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Signing in…' : `Sign In as ${ROLE_LABELS[role]}`}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="signin-demo">
            <div className="signin-demo-title">Demo Credentials — click to autofill</div>
            <div className="signin-demo-cards">
              {Object.entries(CREDENTIALS).map(([r, cred]) => (
                <button
                  key={r}
                  type="button"
                  className={`signin-demo-card${role === r ? ' current' : ''}`}
                  onClick={() => autofill(r)}
                >
                  <div className="signin-demo-role">{ROLE_LABELS[r]}</div>
                  <div className="signin-demo-email">{cred.email}</div>
                  <div className="signin-demo-pass">{cred.password}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

