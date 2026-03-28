import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Briefcase, FileText, MessageSquare,
  LogOut, Plus, Pencil, Trash2, Check, X,
  Download, Users, TrendingUp, Menu, Bell, AlertCircle, Image,
  UserPlus, ShieldCheck, ShieldOff, Ban,
} from 'lucide-react';
import {
  getJobs, getJobsByAdmin, addJob, updateJob, deleteJob,
  getAllApplications, getApplicationsByAdmin, updateApplicationStatus, downloadResume,
  getQueries, resolveQuery,
  getAdminRequests, getAllAdmins, setAdminBanned,
  approveAdminRequest, rejectAdminRequest,
} from '../../utils/firestore';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ThemeToggle from '../../components/ThemeToggle';
import coinImg from '../../assets/coin.png';



/* ── Read file as base64 ──────────────────────────────────── */
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/* ─────────────── Job Modal ─────────────────────────────────── */
function JobModal({ job, onClose, onSave }) {
  const [form, setForm] = useState(
    job || { title: '', company: '', location: '', salary: '', description: '', experience: '', type: 'Full-time', logoData: '' }
  );
  const [logoPreview, setLogoPreview] = useState(job?.logoData || '');

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert('Logo too large — max 2 MB'); e.target.value = ''; return; }
    const preview = await readFileAsBase64(file);
    setLogoPreview(preview);
    setForm(f => ({ ...f, logoData: preview }));
  };

  const submit = e => {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) return;
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.375rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-heading)' }}>
            {job ? '✏️ Edit Job' : '➕ Add New Job'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit}>
          {/* Company Logo Upload */}
          <div style={{ marginBottom: '1rem' }}>
            <label className="form-label">Company Logo <span style={{ color: 'var(--text-faint)', fontWeight: '400', textTransform: 'none', letterSpacing: 0 }}>(optional, max 2 MB)</span></label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {logoPreview ? (
                <img src={logoPreview} alt="Logo preview" style={{
                  width: '52px', height: '52px', borderRadius: 'var(--radius-md)',
                  objectFit: 'cover', border: '1px solid var(--border)',
                }} />
              ) : (
                <div style={{
                  width: '52px', height: '52px', borderRadius: 'var(--radius-md)',
                  background: 'var(--primary-lighter)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: 'var(--primary)', flexShrink: 0,
                }}>
                  <Image size={20} />
                </div>
              )}
              <label style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.45rem 0.9rem', borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)', cursor: 'pointer',
                fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)',
                transition: 'all 0.2s', background: 'var(--bg-input)',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
                <Image size={14} /> {logoPreview ? 'Change' : 'Upload'}
                <input type="file" accept="image/*" onChange={handleLogoChange} style={{ display: 'none' }} />
              </label>
              {logoPreview && (
                <button type="button" onClick={() => { setLogoPreview(''); setForm(f => ({ ...f, logoData: '' })); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-faint)', fontSize: '0.8rem', fontWeight: '600' }}>
                  Remove
                </button>
              )}
            </div>
          </div>

          <div className="form-grid-2">
            {[
              { name: 'title',      label: 'Job Title',  placeholder: 'Senior Developer',  span: true },
              { name: 'company',    label: 'Company',     placeholder: 'TechCorp Solutions' },
              { name: 'location',   label: 'Location',    placeholder: 'Mumbai / Remote' },
              { name: 'salary',     label: 'Salary',      placeholder: '₹12–18 LPA' },
              { name: 'experience', label: 'Experience',  placeholder: '3+ years' },
            ].map(f => (
              <div key={f.name} style={{ gridColumn: f.span ? '1 / -1' : 'auto' }}>
                <label className="form-label">{f.label}</label>
                <input className="form-input" name={f.name} placeholder={f.placeholder}
                  value={form[f.name] || ''} onChange={handle} />
              </div>
            ))}
            <div>
              <label className="form-label">Job Type</label>
              <select className="form-input" name="type" value={form.type} onChange={handle}>
                {['Full-time','Part-time','Contract','Remote','Internship'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ margin: '1rem 0 1.5rem' }}>
            <label className="form-label">Job Description</label>
            <textarea className="form-input" name="description" rows={4} style={{ resize: 'vertical' }}
              placeholder="Describe the role, responsibilities and requirements…"
              value={form.description} onChange={handle} />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button type="button" onClick={onClose} className="btn-secondary"
              style={{ padding: '0.575rem 1.375rem', fontSize: '0.875rem' }}>Cancel</button>
            <button type="submit" className="btn-primary"
              style={{ padding: '0.575rem 1.375rem', fontSize: '0.875rem' }}>
              {job ? 'Save Changes' : 'Add Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─────────────── Stat Card ─────────────────────────────────── */
function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="stat-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem' }}>{label}</p>
          <p style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-heading)', lineHeight: 1 }}>{value}</p>
          {sub && <p style={{ fontSize: '0.72rem', color: '#16a34a', marginTop: '0.3rem' }}>{sub}</p>}
        </div>
        <div style={{ width: '44px', height: '44px', borderRadius: '11px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={20} color="white" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Application Card (mobile) ─────────────────── */
function AppCard({ a, onApprove, onReject, onDownload }) {
  const dateStr = a.submittedAt?.toDate ? a.submittedAt.toDate().toLocaleDateString() : (a.submittedAt ? new Date(a.submittedAt).toLocaleDateString() : '—');
  return (
    <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '0.875rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', gap: '0.5rem' }}>
        <div>
          <p style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.925rem' }}>{a.name}</p>
          <p style={{ fontSize: '0.775rem', color: 'var(--text-faint)' }}>{a.email}</p>
        </div>
        <span className={`badge ${a.status === 'Approved' ? 'badge-green' : a.status === 'Rejected' ? 'badge-red' : 'badge-yellow'}`} style={{ flexShrink: 0 }}>
          {a.status}
        </span>
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '0.25rem' }}>{a.jobTitle || '—'}</p>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-faint)', marginBottom: '1rem' }}>
        📞 {a.phone} · 📅 {dateStr}
      </p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button className="btn-success" style={{ flex: 1, minWidth: '80px' }} onClick={onApprove}><Check size={12} /> Approve</button>
        <button className="btn-danger"  style={{ flex: 1, minWidth: '80px' }} onClick={onReject}><X size={12} /> Reject</button>
        <button className="btn-download" style={{ flex: 1, minWidth: '100px', opacity: a.resumeData ? 1 : 0.45 }}
          onClick={onDownload} disabled={!a.resumeData} title={!a.resumeData ? 'No resume uploaded' : 'Download resume'}>
          <Download size={12} /> Resume
        </button>
      </div>
    </div>
  );
}

/* ─────────────── Format Firestore timestamp ────────────────── */
function fmtDate(ts) {
  if (!ts) return '—';
  if (ts.toDate) return ts.toDate().toLocaleDateString();
  return new Date(ts).toLocaleDateString();
}

/* ═══════════════════════════════════════════════════════════════
    MAIN DASHBOARD
   ═══════════════════════════════════════════════════════════════ */
export default function AdminDashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user, profile, role, isAdmin0, logout: authLogout, loading: authLoading } = useAuth();

  const [section, setSection]       = useState('overview');
  const [jobs, setJobs]             = useState([]);
  const [apps, setApps]             = useState([]);
  const [queries, setQueries]       = useState([]);
  const [adminReqs, setAdminReqs]   = useState([]);
  const [adminList, setAdminList]   = useState([]);
  const [modalJob, setModalJob]     = useState(null);
  const [showModal, setShowModal]   = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [dataLoading, setDataLoading]     = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/admin', { replace: true });
    }
  }, [authLoading, user, navigate]);

  // Load data based on role
  const refresh = useCallback(async () => {
    if (!user || !profile) return;
    setDataLoading(true);
    try {
      if (isAdmin0) {
        // Super Admin: see everything
        const [j, a, q, req, adm] = await Promise.all([
          getJobs(),
          getAllApplications(),
          getQueries(),
          getAdminRequests(),
          getAllAdmins(),
        ]);
        setJobs(j); setApps(a); setQueries(q); setAdminReqs(req); setAdminList(adm);
      } else {
        // Regular Admin: see only their data
        const [j, a] = await Promise.all([
          getJobsByAdmin(user.uid),
          getApplicationsByAdmin(user.uid),
        ]);
        setJobs(j); setApps(a);
        setQueries([]); setAdminReqs([]); setAdminList([]);
      }
    } catch (err) {
      console.error('Failed to load data:', err);
      showToast('Failed to load data', 'error');
    } finally {
      setDataLoading(false);
    }
  }, [user, profile, isAdmin0, showToast]);

  useEffect(() => {
    if (user && profile) refresh();
  }, [user, profile, refresh]);

  const logout = async () => {
    await authLogout();
    showToast('Logged out', 'info');
    navigate('/');
  };

  // ── Job CRUD ───────────────────────────────────────────────
  const saveJob = async (form) => {
    try {
      if (modalJob?.id) {
        await updateJob(modalJob.id, form);
        showToast('Job updated!', 'success');
      } else {
        await addJob(form, user.uid);
        showToast('Job added!', 'success');
      }
      setShowModal(false); setModalJob(null);
      refresh();
    } catch (err) {
      showToast('Failed to save job: ' + err.message, 'error');
    }
  };

  const delJob = async (id) => {
    if (!confirm('Delete this job?')) return;
    try {
      await deleteJob(id);
      showToast('Job deleted', 'error');
      refresh();
    } catch (err) {
      showToast('Failed to delete: ' + err.message, 'error');
    }
  };

  // ── Application actions ────────────────────────────────────
  const handleAppStatus = async (id, status) => {
    try {
      await updateApplicationStatus(id, status);
      showToast(status === 'Approved' ? 'Approved ✅' : 'Rejected', status === 'Approved' ? 'success' : 'error');
      refresh();
    } catch (err) {
      showToast('Failed: ' + err.message, 'error');
    }
  };

  const handleDownloadResume = (app) => {
    try {
      downloadResume(app);
      showToast(`Downloading ${app.resumeName || 'resume'}…`, 'success');
    } catch (err) {
      showToast(err.message || 'No resume stored for this applicant.', 'error');
    }
  };

  // ── Query actions ──────────────────────────────────────────
  const handleResolveQuery = async (id) => {
    try {
      await resolveQuery(id);
      showToast('Query resolved ✅', 'success');
      refresh();
    } catch (err) {
      showToast('Failed: ' + err.message, 'error');
    }
  };

  // ── Admin request actions (Admin_0 only) ───────────────────
  const handleApproveAdmin = async (req) => {
    try {
      await approveAdminRequest(req, user.uid);
      showToast(`Admin "${req.name}" approved! ✅`, 'success');
      refresh();
    } catch (err) {
      showToast('Approval failed: ' + (err.message || 'Unknown error'), 'error');
    }
  };

  const handleRejectAdmin = async (req) => {
    try {
      await rejectAdminRequest(req.id, user.uid);
      showToast('Request rejected', 'info');
      refresh();
    } catch (err) {
      showToast('Rejection failed: ' + err.message, 'error');
    }
  };

  const handleToggleBan = async (admin) => {
    const action = admin.banned ? 'unban' : 'ban';
    if (!confirm(`${action === 'ban' ? 'Ban' : 'Unban'} "${admin.name}"?`)) return;
    try {
      await setAdminBanned(admin.id, !admin.banned);
      showToast(`Admin ${action}ned`, action === 'ban' ? 'error' : 'success');
      refresh();
    } catch (err) {
      showToast('Failed: ' + err.message, 'error');
    }
  };

  // ── Navigation items (role-based) ──────────────────────────
  const navItems = [
    { id: 'overview',     icon: LayoutDashboard, label: 'Overview' },
    { id: 'jobs',         icon: Briefcase,       label: 'Manage Jobs' },
    { id: 'applications', icon: FileText,        label: 'Applications' },
    ...(isAdmin0 ? [
      { id: 'queries',       icon: MessageSquare, label: 'Queries' },
      { id: 'admin_requests',icon: UserPlus,      label: 'Admin Requests' },
      { id: 'manage_admins', icon: ShieldCheck,   label: 'Manage Admins' },
    ] : []),
  ];

  const pendingQueries  = queries.filter(q => !q.resolved).length;
  const pendingRequests = adminReqs.filter(r => r.status === 'pending').length;
  const closeSidebar    = () => setIsSidebarOpen(false);

  // Don't render until auth is resolved
  if (authLoading || !profile) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-body)' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', border: '3px solid var(--border)', borderTop: '3px solid var(--primary)', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div className="admin-layout">

      {/* ── Mobile Overlay ─────────────────────────────────── */}
      {isSidebarOpen && (<div className="sidebar-overlay" onClick={closeSidebar} />)}

      {/* ── Sidebar ────────────────────────────────────────── */}
      <aside className={`admin-sidebar${isSidebarOpen ? ' sidebar-open' : ''}`}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', paddingLeft: '0.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <img src={coinImg} alt="OJA" style={{ width: '34px', height: '34px', borderRadius: '9px', objectFit: 'cover', flexShrink: 0 }} />
            <span style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-heading)', whiteSpace: 'nowrap' }}>OJA Admin</span>
          </div>
          <button className="sidebar-close-btn" onClick={closeSidebar} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {navItems.map(({ id, icon: Icon, label }) => (
            <div key={id}
              className={`sidebar-item${section === id ? ' active' : ''}`}
              onClick={() => { setSection(id); closeSidebar(); }}>
              <Icon size={17} style={{ flexShrink: 0 }} />
              <span>{label}</span>
              {id === 'queries' && pendingQueries > 0 && (
                <span style={{ marginLeft: 'auto', background: '#dc2626', color: 'white', borderRadius: '9999px', fontSize: '0.65rem', fontWeight: '700', padding: '1px 6px', flexShrink: 0 }}>{pendingQueries}</span>
              )}
              {id === 'admin_requests' && pendingRequests > 0 && (
                <span style={{ marginLeft: 'auto', background: '#f59e0b', color: 'white', borderRadius: '9999px', fontSize: '0.65rem', fontWeight: '700', padding: '1px 6px', flexShrink: 0 }}>{pendingRequests}</span>
              )}
            </div>
          ))}
        </nav>

        {/* Admin info + logout */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.875rem', whiteSpace: 'nowrap' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0,
              background: isAdmin0 ? '#f59e0b' : 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: '700', color: 'white',
            }}>
              {profile.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-heading)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profile.name}</p>
              <p style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                {isAdmin0 ? '🛡️ Super Admin' : 'Administrator'}
              </p>
            </div>
          </div>
          <button onClick={logout} className="btn-danger" style={{
            width: '100%', padding: '0.55rem 0.75rem', fontSize: '0.825rem',
            justifyContent: 'center',
          }}>
            <LogOut size={15} /> Logout
          </button>
        </div>
      </aside>

      {/* ── Main content ───────────────────────────────────── */}
      <div className="admin-content">

        {/* Top bar */}
        <header style={{
          background: 'var(--bg-nav)', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 1.25rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', minWidth: 0 }}>
            <button className="hamburger-btn" onClick={() => setIsSidebarOpen(true)} aria-label="Open sidebar">
              <Menu size={22} />
            </button>
            <div style={{ minWidth: 0 }}>
              <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-heading)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {navItems.find(n => n.id === section)?.label}
              </h2>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-faint)', whiteSpace: 'nowrap' }}>Welcome, {profile.name}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <ThemeToggle />
            {(pendingQueries + pendingRequests) > 0 && (
              <div style={{ position: 'relative' }}>
                <Bell size={19} style={{ color: 'var(--text-muted)' }} />
                <span style={{
                  position: 'absolute', top: '-6px', right: '-7px',
                  width: '15px', height: '15px', borderRadius: '50%',
                  background: '#dc2626', fontSize: '0.6rem', fontWeight: '700',
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{pendingQueries + pendingRequests}</span>
              </div>
            )}
          </div>
        </header>

        {/* Scrollable body */}
        <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: 'clamp(1rem,3vw,2rem)' }}>

          {dataLoading ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-faint)' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '3px solid var(--border)', borderTop: '3px solid var(--primary)', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
              <p>Loading data…</p>
            </div>
          ) : (
            <>
              {/* ── Overview ── */}
              {section === 'overview' && (
                <div className="animate-fade-in">
                  <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
                    <StatCard icon={Briefcase}     label={isAdmin0 ? "All Jobs" : "Your Jobs"}  value={jobs.length}    color="var(--primary)" sub="Active listings" />
                    <StatCard icon={Users}         label="Applications"     value={apps.length}    color="#0ea5e9" sub="Total received" />
                    {isAdmin0 && <StatCard icon={MessageSquare} label="Queries" value={queries.length} color="#8b5cf6" sub={`${pendingQueries} pending`} />}
                    {isAdmin0 && <StatCard icon={UserPlus}      label="Admin Requests" value={adminReqs.filter(r => r.status === 'pending').length} color="#f59e0b" sub="Pending approval" />}
                    {!isAdmin0 && <StatCard icon={TrendingUp}   label="Approval Rate"
                      value={apps.length ? Math.round(apps.filter(a => a.status === 'Approved').length / apps.length * 100) + '%' : '—'}
                      color="#16a34a" sub="Applications approved" />}
                  </div>

                  <div className="admin-overview-grid">
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '1rem' }}>🕐 Recent Jobs</h3>
                      {jobs.length === 0 && <p style={{ color: 'var(--text-faint)', fontSize: '0.825rem' }}>No jobs yet.</p>}
                      {jobs.slice(0, 4).map(j => (
                        <div key={j.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.625rem 0', borderBottom: '1px solid var(--border-light)', gap: '0.5rem' }}>
                          <div style={{ minWidth: 0 }}>
                            <p style={{ fontWeight: '600', color: 'var(--text-body)', fontSize: '0.825rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{j.title}</p>
                            <p style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>{j.company}</p>
                          </div>
                          <span className="badge badge-blue" style={{ flexShrink: 0 }}>{j.type}</span>
                        </div>
                      ))}
                    </div>

                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '1rem' }}>📋 Recent Applications</h3>
                      {apps.length === 0 && <p style={{ color: 'var(--text-faint)', fontSize: '0.825rem' }}>No applications yet.</p>}
                      {apps.slice(0, 4).map(a => (
                        <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.625rem 0', borderBottom: '1px solid var(--border-light)', gap: '0.5rem' }}>
                          <div style={{ minWidth: 0 }}>
                            <p style={{ fontWeight: '600', color: 'var(--text-body)', fontSize: '0.825rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.name}</p>
                            <p style={{ fontSize: '0.72rem', color: 'var(--text-faint)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.jobTitle}</p>
                          </div>
                          <span className={`badge ${a.status === 'Approved' ? 'badge-green' : a.status === 'Rejected' ? 'badge-red' : 'badge-yellow'}`} style={{ flexShrink: 0 }}>{a.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Manage Jobs ── */}
              {section === 'jobs' && (
                <div className="animate-fade-in">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.375rem', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div>
                      <h2 className="section-title">Manage Jobs</h2>
                      <p className="section-subtitle">{jobs.length} jobs listed</p>
                    </div>
                    <button className="btn-primary" style={{ whiteSpace: 'nowrap' }}
                      onClick={() => { setModalJob(null); setShowModal(true); }}>
                      <Plus size={15} /> Add New Job
                    </button>
                  </div>

                  <div className="admin-jobs-grid">
                    {jobs.map(j => (
                      <div key={j.id} className="glass-card" style={{ padding: '1.375rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.625rem', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start', minWidth: 0, flex: 1 }}>
                            {j.logoData ? (
                              <img src={j.logoData} alt={j.company} className="company-logo" style={{ width: '36px', height: '36px' }} />
                            ) : (
                              <div className="company-logo company-logo-placeholder" style={{ width: '36px', height: '36px', fontSize: '0.9rem' }}>
                                <Briefcase size={16} />
                              </div>
                            )}
                            <div style={{ minWidth: 0 }}>
                              <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{j.title}</h3>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{j.company}</p>
                            </div>
                          </div>
                          <span className="badge badge-blue" style={{ flexShrink: 0 }}>{j.type}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.625rem', fontSize: '0.775rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                          <span>📍 {j.location}</span>
                          {j.salary && <span>💰 {j.salary}</span>}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>
                          {j.description}
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          {/* Only show edit/delete if admin owns it or is admin_0 */}
                          {(isAdmin0 || j.adminId === user.uid) && (
                            <>
                              <button className="btn-secondary" style={{ flex: 1, padding: '0.45rem', fontSize: '0.8rem' }}
                                onClick={() => { setModalJob(j); setShowModal(true); }}>
                                <Pencil size={12} /> Edit
                              </button>
                              <button className="btn-danger" style={{ flex: 1, padding: '0.45rem', fontSize: '0.8rem' }}
                                onClick={() => delJob(j.id)}>
                                <Trash2 size={12} /> Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {jobs.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-faint)' }}>
                      <Briefcase size={44} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
                      <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>No jobs posted yet</p>
                      <p style={{ fontSize: '0.875rem' }}>Click "Add New Job" to get started</p>
                    </div>
                  )}
                </div>
              )}

              {/* ── Applications ── */}
              {section === 'applications' && (
                <div className="animate-fade-in">
                  <div style={{ marginBottom: '1.375rem' }}>
                    <h2 className="section-title">Applications</h2>
                    <p className="section-subtitle">{apps.length} total</p>
                  </div>

                  {/* Mobile card view */}
                  <div className="mobile-app-cards">
                    {apps.map(a => (
                      <AppCard key={a.id} a={a}
                        onApprove={() => handleAppStatus(a.id, 'Approved')}
                        onReject={() => handleAppStatus(a.id, 'Rejected')}
                        onDownload={() => handleDownloadResume(a)}
                      />
                    ))}
                    {apps.length === 0 && (
                      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-faint)' }}>
                        <FileText size={40} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
                        <p>No applications yet</p>
                      </div>
                    )}
                  </div>

                  {/* Desktop table view */}
                  <div className="desktop-app-table glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="table-scroll">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Candidate</th>
                            <th>Job Applied</th>
                            <th>Phone</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {apps.map(a => (
                            <tr key={a.id}>
                              <td>
                                <div style={{ fontWeight: '600', color: 'var(--text-heading)' }}>{a.name}</div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>{a.email}</div>
                              </td>
                              <td style={{ color: 'var(--primary)' }}>{a.jobTitle || '—'}</td>
                              <td style={{ fontSize: '0.8rem' }}>{a.phone}</td>
                              <td style={{ fontSize: '0.8rem', color: 'var(--text-faint)', whiteSpace: 'nowrap' }}>{fmtDate(a.submittedAt)}</td>
                              <td>
                                <span className={`badge ${a.status === 'Approved' ? 'badge-green' : a.status === 'Rejected' ? 'badge-red' : 'badge-yellow'}`}>
                                  {a.status}
                                </span>
                              </td>
                              <td>
                                <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'nowrap' }}>
                                  <button className="btn-success" onClick={() => handleAppStatus(a.id, 'Approved')}>
                                    <Check size={11} /> Approve
                                  </button>
                                  <button className="btn-danger" onClick={() => handleAppStatus(a.id, 'Rejected')}>
                                    <X size={11} /> Reject
                                  </button>
                                  <button className="btn-download"
                                    onClick={() => handleDownloadResume(a)}
                                    disabled={!a.resumeData}
                                    title={a.resumeData ? `Download ${a.resumeName || 'resume'}` : 'No resume stored'}>
                                    <Download size={11} /> {a.resumeData ? 'Resume' : 'No file'}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {apps.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-faint)' }}>
                          <FileText size={40} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
                          <p>No applications received yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Queries (Admin_0 only) ── */}
              {section === 'queries' && isAdmin0 && (
                <div className="animate-fade-in">
                  <div style={{ marginBottom: '1.375rem' }}>
                    <h2 className="section-title">Query Management</h2>
                    <p className="section-subtitle">{pendingQueries} pending · {queries.filter(q => q.resolved).length} resolved</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                    {queries.map(q => (
                      <div key={q.id} className="glass-card" style={{ padding: '1.375rem', borderLeft: `3px solid ${q.resolved ? '#16a34a' : '#f59e0b'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                          <div style={{ flex: 1, minWidth: '220px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.95rem' }}>{q.name}</span>
                              <span className={`badge ${q.resolved ? 'badge-green' : 'badge-yellow'}`}>
                                {q.resolved ? '✅ Resolved' : '⏳ Pending'}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginBottom: '0.625rem' }}>
                              📧 {q.email} · 📞 {q.phone} · 🕐 {fmtDate(q.submittedAt)}
                            </p>
                            <p style={{ color: 'var(--text-body)', fontSize: '0.875rem', lineHeight: 1.6 }}>{q.message}</p>
                          </div>
                          {!q.resolved && (
                            <button className="btn-success" style={{ whiteSpace: 'nowrap' }}
                              onClick={() => handleResolveQuery(q.id)}>
                              <Check size={13} /> Mark Resolved
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                    {queries.length === 0 && (
                      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-faint)' }}>
                        <MessageSquare size={40} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
                        <p>No queries received yet</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── Admin Requests (Admin_0 only) ── */}
              {section === 'admin_requests' && isAdmin0 && (
                <div className="animate-fade-in">
                  <div style={{ marginBottom: '1.375rem' }}>
                    <h2 className="section-title">Admin Registration Requests</h2>
                    <p className="section-subtitle">{pendingRequests} pending · {adminReqs.filter(r => r.status !== 'pending').length} processed</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                    {adminReqs.map(req => (
                      <div key={req.id} className="glass-card" style={{ padding: '1.375rem', borderLeft: `3px solid ${req.status === 'pending' ? '#f59e0b' : req.status === 'approved' ? '#16a34a' : '#dc2626'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                          <div style={{ flex: 1, minWidth: '200px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.95rem' }}>{req.name}</span>
                              <span className={`badge ${req.status === 'pending' ? 'badge-yellow' : req.status === 'approved' ? 'badge-green' : 'badge-red'}`}>
                                {req.status === 'pending' ? '⏳ Pending' : req.status === 'approved' ? '✅ Approved' : '❌ Rejected'}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📧 {req.email} · 🕐 {fmtDate(req.createdAt)}</p>
                          </div>
                          {req.status === 'pending' && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button className="btn-success" onClick={() => handleApproveAdmin(req)}>
                                <Check size={13} /> Approve
                              </button>
                              <button className="btn-danger" onClick={() => handleRejectAdmin(req)}>
                                <X size={13} /> Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {adminReqs.length === 0 && (
                      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-faint)' }}>
                        <UserPlus size={40} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
                        <p>No admin registration requests</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── Manage Admins (Admin_0 only) ── */}
              {section === 'manage_admins' && isAdmin0 && (
                <div className="animate-fade-in">
                  <div style={{ marginBottom: '1.375rem' }}>
                    <h2 className="section-title">Manage Admins</h2>
                    <p className="section-subtitle">{adminList.length} registered admins</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                    {adminList.map(adm => (
                      <div key={adm.id} className="glass-card" style={{ padding: '1.375rem', opacity: adm.banned ? 0.6 : 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flex: 1 }}>
                            <div style={{
                              width: '38px', height: '38px', borderRadius: '50%', flexShrink: 0,
                              background: adm.role === 'admin_0' ? '#f59e0b' : 'var(--primary)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '0.85rem', fontWeight: '700', color: 'white',
                            }}>
                              {adm.name?.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <span style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.925rem' }}>{adm.name}</span>
                                <span className={`badge ${adm.role === 'admin_0' ? 'badge-yellow' : 'badge-blue'}`}>
                                  {adm.role === 'admin_0' ? '🛡️ Super Admin' : 'Admin'}
                                </span>
                                {adm.banned && <span className="badge badge-red">🚫 Banned</span>}
                              </div>
                              <p style={{ fontSize: '0.775rem', color: 'var(--text-faint)' }}>{adm.email}</p>
                            </div>
                          </div>
                          {/* Don't allow banning admin_0 */}
                          {adm.role !== 'admin_0' && (
                            <button
                              className={adm.banned ? 'btn-success' : 'btn-danger'}
                              style={{ whiteSpace: 'nowrap' }}
                              onClick={() => handleToggleBan(adm)}>
                              {adm.banned ? <><ShieldCheck size={13} /> Unban</> : <><Ban size={13} /> Ban</>}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                    {adminList.length === 0 && (
                      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-faint)' }}>
                        <Users size={40} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
                        <p>No admins registered yet</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Job Modal */}
      {showModal && <JobModal job={modalJob} onClose={() => { setShowModal(false); setModalJob(null); }} onSave={saveJob} />}
    </div>
  );
}
