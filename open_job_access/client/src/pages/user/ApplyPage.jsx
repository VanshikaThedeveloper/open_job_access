import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, FileText, MessageSquare, Send, CheckCircle, Loader, Briefcase } from 'lucide-react';
import UserNav from '../../components/UserNav';
import WhatsAppFab from '../../components/WhatsAppFab';
import Footer from '../../components/Footer';
import { getJobs, submitApplication } from '../../utils/firestore';
import { useToast } from '../../context/ToastContext';

// ── Convert file → base64 data URL ─────────────────────────────
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export default function ApplyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [job, setJob]       = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const [resumeFile, setResumeFile]       = useState(null);
  const [resumeError, setResumeError]     = useState('');

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    getJobs().then(jobs => {
      setJob(jobs.find(j => j.id === id) || null);
    }).catch(() => {});
  }, [id]);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setResumeError('');
    if (!file) { setResumeFile(null); return; }
    if (file.size > 5 * 1024 * 1024) {
      setResumeError('File too large — max 5 MB');
      setResumeFile(null);
      e.target.value = '';
      return;
    }
    setResumeFile(file);
  };

  const validate = () => {
    if (!form.name.trim())  { showToast('Name is required', 'error');         return false; }
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      showToast('Valid email is required', 'error'); return false;
    }
    if (!form.phone.trim()) { showToast('Phone number is required', 'error'); return false; }
    if (!resumeFile) {
      showToast('Please upload your resume', 'error'); return false;
    }
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
        const resumeData = await readFileAsBase64(resumeFile);
        await submitApplication({
          ...form,
          jobId:      id,
          adminId:    job?.adminId || '',
          jobTitle:   job?.title,
          company:    job?.company,
          resumeData,
          resumeName: resumeFile.name,
        });
        showToast('Application submitted! 🎉', 'success');
      setSubmitted(true);
    } catch (err) {
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  /* ── Success screen ─────────────────────────────────────────── */
  if (submitted) return (
    <div style={{ background: 'var(--bg-body)', minHeight: '100vh' }}>
      <UserNav />
      <div style={{ maxWidth: '560px', margin: '0 auto', padding: 'clamp(2rem,8vw,4rem) 1rem', textAlign: 'center' }}>
        <div className="glass-card animate-fade-in" style={{ padding: 'clamp(2rem,6vw,3rem)' }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '50%', margin: '0 auto 1.375rem',
            background: '#16a34a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px rgba(22,163,74,0.2)',
          }}>
            <CheckCircle size={34} color="white" />
          </div>
          <h2 style={{ fontSize: 'clamp(1.35rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.75rem' }}>
            Application Submitted!
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.7, fontSize: '0.9rem' }}>
            {`Your application for "${job?.title}" at ${job?.company} has been received. We'll be in touch soon.`}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-secondary btn-full-mobile" onClick={() => navigate('/jobs/explore')}>Browse More Jobs</button>
            <button className="btn-primary  btn-full-mobile" onClick={() => navigate('/')}>Go to Home</button>
          </div>
        </div>
      </div>
      <WhatsAppFab />
    </div>
  );

  /* ── Form screen ────────────────────────────────────────────── */
  return (
    <div style={{ background: 'var(--bg-body)', minHeight: '100vh' }}>
      <UserNav />

      <div style={{ maxWidth: '680px', margin: '0 auto', padding: 'clamp(1.25rem,4vw,2rem) 1rem' }}>
        {/* Back */}
        <button onClick={() => navigate(-1)} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
          fontSize: '0.875rem', fontWeight: '600', marginBottom: '1.375rem', transition: 'color 0.2s',
          fontFamily: 'inherit',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          <ArrowLeft size={15} /> Back
        </button>

        {/* Job info bar */}
        {job && (
          <div className="glass-card animate-fade-in" style={{ padding: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            {job.logoData ? (
              <img src={job.logoData} alt={job.company} className="company-logo" />
            ) : (
              <div className="company-logo company-logo-placeholder">
                <Briefcase size={20} />
              </div>
            )}
            <div style={{ minWidth: 0 }}>
              <p style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{job.title}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>{job.company} · {job.location}</p>
            </div>
          </div>
        )}

        {/* Form card */}
        <div className="glass-card animate-fade-in" style={{ padding: 'clamp(1.25rem,4vw,2rem)' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '1.375rem' }}>
            📄 Job Application Form
          </h2>

          <form onSubmit={submit}>
            {/* Name + Email */}
            <div className="form-grid-2" style={{ marginBottom: '1rem' }}>
              <div>
                <label className="form-label">Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <User size={14} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                  <input className="form-input" name="name" placeholder="John Doe"
                    value={form.name} onChange={handle} style={{ paddingLeft: '2.5rem' }} />
                </div>
              </div>
              <div>
                <label className="form-label">Email Address *</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={14} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                  <input className="form-input" name="email" type="email" placeholder="john@example.com"
                    value={form.email} onChange={handle} style={{ paddingLeft: '2.5rem' }} />
                </div>
              </div>
            </div>

            {/* Phone */}
            <div style={{ marginBottom: '1rem' }}>
              <label className="form-label">Phone Number *</label>
              <div style={{ position: 'relative' }}>
                <Phone size={14} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" name="phone" placeholder="+91 9876 543 210"
                  value={form.phone} onChange={handle} style={{ paddingLeft: '2.5rem' }} />
              </div>
            </div>

            {/* Resume upload */}
            {(
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label">Resume * <span style={{ color: 'var(--text-faint)', fontWeight: '400', textTransform: 'none', letterSpacing: 0 }}>(PDF / DOC / DOCX, max 5 MB)</span></label>
                <label style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer',
                  background: 'var(--bg-input)',
                  border: `1.5px dashed ${resumeFile ? '#16a34a' : resumeError ? '#dc2626' : 'var(--border-input)'}`,
                  borderRadius: 'var(--radius-md)', padding: '0.875rem 1.1rem', transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => { if (!resumeFile) e.currentTarget.style.borderColor = 'var(--primary)'; }}
                  onMouseLeave={e => { if (!resumeFile) e.currentTarget.style.borderColor = resumeError ? '#dc2626' : 'var(--border-input)'; }}>
                  <FileText size={17} style={{ color: resumeFile ? '#16a34a' : resumeError ? '#dc2626' : 'var(--text-faint)', flexShrink: 0 }} />
                  <span style={{ color: resumeFile ? '#16a34a' : resumeError ? '#dc2626' : 'var(--text-muted)', fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {resumeFile ? `✅ ${resumeFile.name}` : resumeError || 'Click to upload your resume…'}
                  </span>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
                </label>
                {resumeError && <p style={{ color: '#dc2626', fontSize: '0.75rem', marginTop: '0.3rem' }}>{resumeError}</p>}
              </div>
            )}

            {/* Message */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">
                Cover Letter / Message
              </label>
              <div style={{ position: 'relative' }}>
                <MessageSquare size={14} style={{ position: 'absolute', left: '0.875rem', top: '0.875rem', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <textarea className="form-input" name="message" rows={5}
                  placeholder="Tell us why you're the perfect fit for this role…"
                  value={form.message} onChange={handle}
                  style={{ paddingLeft: '2.5rem', resize: 'vertical' }} />
              </div>
            </div>

            {/* Submit */}
            <button className="btn-primary" type="submit" style={{ width: '100%', fontSize: '0.95rem', padding: '0.75rem' }} disabled={loading}>
              {loading
                ? <><Loader size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> Submitting…</>
                : <><Send size={15} /> Submit Application</>
              }
            </button>
          </form>
        </div>
      </div>

      <Footer />
      <WhatsAppFab />
    </div>
  );
}
