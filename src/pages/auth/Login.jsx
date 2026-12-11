import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AeternaSplash from './aeterna/AeternaSplash';
import AmbientParticles from './aeterna/AmbientParticles';
import { Logo, LogoDefs, Wordmark } from './aeterna/AeternaLogo';
import './aeterna/aeterna.css';

const SPLASH_DURATION_MS = 3000;

const HOME_BY_ROLE = {
  admin: '/admin/dashboard',
  supervisor: '/supervisor/dashboard',
  volunteer: '/volunteer/dashboard',
};

export default function Login() {
  const [showSplash, setShowSplash] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timerId = setTimeout(() => setShowSplash(false), SPLASH_DURATION_MS);
    return () => clearTimeout(timerId);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { user } = await login(email, password);
      navigate(
        user.must_change_password === 1
          ? '/change-password'
          : HOME_BY_ROLE[user.role] ?? HOME_BY_ROLE.volunteer,
      );
    } catch (message) {
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="aeterna" dir="ltr" lang="en">
      <LogoDefs />
      <main>
        <AmbientParticles />
        {showSplash ? (
          <AeternaSplash />
        ) : (
          <section className="screen login">
            <div className="login-glow" />
            <div className="login-card">
              <Logo />
              <Wordmark className="login-wordmark" />
              <div className="login-tagline">Volunteer Management Platform</div>
              <h1>أهلاً بعودتك</h1>
              <p className="subtitle">معاً ننظم الجهود ونصنع أثراً</p>

              {error && <p className="error" role="alert" dir="auto">{error}</p>}

              <form onSubmit={handleSubmit}>
                <label htmlFor="email">البريد الإلكتروني</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <label htmlFor="password">كلمة المرور</label>
                <div className="field">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <span className="button-spinner" aria-label="Signing in" />
                  ) : (
                    <>تسجيل الدخول <span>→</span></>
                  )}
                </button>
              </form>

            </div>
            <footer>BUILD BEYOND · AETERNA</footer>
          </section>
        )}
      </main>
    </div>
  );
}