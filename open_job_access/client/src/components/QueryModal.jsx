import { useState } from 'react';
import { X, User, Mail, Phone, MessageSquare, Send, Loader, CheckCircle } from 'lucide-react';
import { submitQuery } from '../utils/firestore';
import { useToast } from '../context/ToastContext';

export default function QueryModal({ onClose }) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim())  { showToast('Name is required', 'error'); return false; }
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      showToast('Valid email is required', 'error'); return false;
    }
    if (!form.phone.trim()) { showToast('Phone number is required', 'error'); return false; }
    if (!form.message.trim()) { showToast('Please enter your query', 'error'); return false; }
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await submitQuery({ ...form });
      showToast('Query sent! We will respond soon. 🎉', 'success');
      setSubmitted(true);
    } catch {
      showToast('Failed to send query. Try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ maxWidth: '480px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={20} style={{ color: 'var(--primary)' }} />
            Send a Query
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '4px' }}>
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          /* Success state */
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'var(--primary-lighter)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem',
            }}>
              <CheckCircle size={28} style={{ color: 'var(--primary)' }} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
              Query Sent!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Thank you for reaching out. Our team will get back to you soon.
            </p>
            <button className="btn-primary" onClick={onClose} style={{ padding: '0.6rem 2rem' }}>
              Done
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={submit}>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              Have a question about a job, our services, or anything else? Drop us a message and we'll get back to you.
            </p>

            <div style={{ marginBottom: '0.875rem' }}>
              <label className="form-label">Full Name *</label>
              <div style={{ position: 'relative' }}>
                <User size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" name="name" placeholder="John Doe" value={form.name} onChange={handle} style={{ paddingLeft: '2.6rem' }} />
              </div>
            </div>

            <div style={{ marginBottom: '0.875rem' }}>
              <label className="form-label">Email Address *</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" name="email" type="email" placeholder="john@email.com" value={form.email} onChange={handle} style={{ paddingLeft: '2.6rem' }} />
              </div>
            </div>

            <div style={{ marginBottom: '0.875rem' }}>
              <label className="form-label">Phone Number *</label>
              <div style={{ position: 'relative' }}>
                <Phone size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handle} style={{ paddingLeft: '2.6rem' }} />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Your Query *</label>
              <textarea className="form-input" name="message" rows={4} style={{ resize: 'vertical' }}
                placeholder="Type your question or message here…"
                value={form.message} onChange={handle} />
            </div>

            <button className="btn-primary" type="submit" style={{ width: '100%' }} disabled={loading}>
              {loading
                ? <><Loader size={15} style={{ animation: 'spin 0.7s linear infinite' }} /> Sending…</>
                : <><Send size={15} /> Send Query</>
              }
            </button>
          </form>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
