import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { submitAdminRequest } from '../../utils/firestore';
import { auth } from '../../utils/firebase';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { useToast } from '../../context/ToastContext';
import ThemeToggle from '../../components/ThemeToggle';
import coinImg from '../../assets/coin.png';

export default function AdminAuth() {
  const [tab, setTab] = useState('login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { login, user } = useAuth();

  // If already logged in, redirect
  if (user) {
    navigate('/admin/dashboard', { replace: true });
    return null;
  }

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { showToast('Please fill all fields', 'error'); return; }
    setLoading(true);

    try {
      if (tab === 'register') {
        if (!form.name.trim()) { showToast('Name is required', 'error'); setLoading(false); return; }
        if (form.password.length < 6) { showToast('Password must be at least 6 characters', 'error'); setLoading(false); return; }

        // Spark plan: create Auth account immediately, then sign out
        // The user can't access the dashboard until Admin_0 creates their admins/ doc
        const cred = await createUserWithEmailAndPassword(
          auth,
          form.email.trim().toLowerCase(),
          form.password
        );
        // Immediately sign out — don't keep them logged in
        await signOut(auth);

        // Store request with the UID for easy approval
        await submitAdminRequest({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          uid: cred.user.uid,
        });
        setRegistered(true);
        showToast('Registration request submitted!', 'success');
      } else {
        // Firebase Auth login
        const adminDoc = await login(form.email.trim(), form.password);
        showToast(`Welcome back, ${adminDoc.name}!`, 'success');
        setTimeout(() => navigate('/admin/dashboard'), 400);
      }
    } catch (err) {
      const msg = err.code === 'auth/invalid-credential'
        ? 'Invalid email or password'
        : err.code === 'auth/user-not-found'
          ? 'No account found with this email'
          : err.code === 'auth/too-many-requests'
            ? 'Too many attempts. Try again later.'
            : err.message || 'Something went wrong';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  // ── Registration success screen ─────────────────────────────
  if (registered) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '1.5rem 1rem', background: 'var(--bg-hero)',
      }}>
        <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 50 }}>
          <ThemeToggle />
        </div>
        <div className="animate-fade-in glass-card" style={{ maxWidth: '440px', padding: 'clamp(1.5rem, 5vw, 2.5rem)', textAlign: 'center' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'var(--primary-lighter)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem',
          }}>
            <CheckCircle size={28} style={{ color: 'var(--primary)' }} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.75rem' }}>
            Registration Submitted!
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '0.75rem' }}>
            Your admin registration request has been submitted for review.
          </p>
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
            background: 'var(--bg-section-alt)', borderRadius: 'var(--radius-md)',
            padding: '0.875rem', marginBottom: '1.5rem', textAlign: 'left',
          }}>
            <AlertCircle size={16} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              The Super Admin will review your request. Once approved, you'll be able to log in with your credentials.
            </p>
          </div>
          <button className="btn-primary" style={{ width: '100%' }}
            onClick={() => { setRegistered(false); setTab('login'); setForm({ name: '', email: '', password: '' }); }}>
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  // ── Main auth form ──────────────────────────────────────────
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '1.5rem 1rem', position: 'relative', overflow: 'hidden',
      background: 'var(--bg-hero)',
    }}>
      {/* Decorative blob */}
      <div style={{
        position: 'absolute', top: '20%', left: '15%',
        width: 'clamp(150px,25vw,350px)', height: 'clamp(150px,25vw,350px)',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.05), transparent)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      {/* Theme toggle */}
      <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 50 }}>
        <ThemeToggle />
      </div>

      <div className="animate-fade-in" style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 10 }}>
        {/* Back */}
        <button onClick={() => navigate('/')} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '0.875rem', fontWeight: '600', marginBottom: '1.75rem', transition: 'color 0.2s',
          fontFamily: 'inherit',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          <ArrowLeft size={15} /> Back to Home
        </button>

        {/* Card */}
        <div className="glass-card" style={{ padding: 'clamp(1.5rem, 5vw, 2.5rem)' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <img src={coinImg} alt="OJA" style={{
              width: '52px', height: '52px', borderRadius: '13px',
              objectFit: 'cover', margin: '0 auto 1rem', display: 'block',
              boxShadow: 'var(--shadow-primary)',
            }} />
            <h1 style={{ fontSize: 'clamp(1.25rem,4vw,1.5rem)', fontWeight: '800', color: 'var(--text-heading)', letterSpacing: '-0.02em' }}>Admin Portal</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>Open Job Access · Management</p>
          </div>

          {/* Tab toggle */}
          <div style={{
            display: 'flex', background: 'var(--bg-section-alt)', borderRadius: 'var(--radius-md)',
            padding: '4px', marginBottom: '1.6rem', border: '1px solid var(--border)',
          }}>
            {['login', 'register'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: '0.575rem', border: 'none', cursor: 'pointer',
                borderRadius: 'calc(var(--radius-md) - 3px)', fontWeight: '600', fontSize: '0.85rem', transition: 'all 0.3s',
                background: tab === t ? 'var(--primary)' : 'transparent',
                color: tab === t ? 'white' : 'var(--text-muted)',
                fontFamily: 'inherit',
              }}>
                {t === 'login' ? '🔐 Login' : '📝 Register'}
              </button>
            ))}
          </div>

          {/* Info for register tab */}
          {tab === 'register' && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
              background: 'var(--bg-section-alt)', borderRadius: 'var(--radius-md)',
              padding: '0.75rem', marginBottom: '1.25rem',
            }}>
              <AlertCircle size={14} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Admin accounts require Super Admin approval. Your request will be reviewed before activation.
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={submit}>
            {tab === 'register' && (
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                  <input className="form-input" name="name" placeholder="John Doe" value={form.name} onChange={handle} style={{ paddingLeft: '2.6rem' }} />
                </div>
              </div>
            )}

            <div style={{ marginBottom: '1rem' }}>
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" name="email" type="email" placeholder="admin@company.com" value={form.email} onChange={handle} style={{ paddingLeft: '2.6rem' }} />
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" name="password" type={showPass ? 'text' : 'password'} placeholder="••••••••"
                  value={form.password} onChange={handle} style={{ paddingLeft: '2.6rem', paddingRight: '2.75rem' }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: '0.875rem', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-faint)',
                }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button className="btn-primary" type="submit" style={{ width: '100%' }} disabled={loading}>
              {loading
                ? <><span style={{ width: '15px', height: '15px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} /> Processing…</>
                : <>{tab === 'login' ? '🔐 Sign In' : '📝 Submit Registration'} <ChevronRight size={15} /></>
              }
            </button>
          </form>

          {tab === 'login' && (
            <p style={{ textAlign: 'center', marginTop: '1.1rem', fontSize: '0.8rem', color: 'var(--text-faint)' }}>
              Don't have an account?{' '}
              <button onClick={() => setTab('register')} style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600', fontFamily: 'inherit' }}>
                Register here
              </button>
            </p>
          )}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
