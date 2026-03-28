import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, DollarSign, Clock, CheckCircle, Bookmark, BookmarkCheck } from 'lucide-react';
import UserNav from '../../components/UserNav';
import WhatsAppFab from '../../components/WhatsAppFab';
import Footer from '../../components/Footer';
import { getJobs, getBookmarks, toggleBookmark } from '../../utils/firestore';
import { useToast } from '../../context/ToastContext';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [job, setJob] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    getJobs().then(jobs => {
      setJob(jobs.find(j => j.id === id) || null);
    }).catch(() => {});
    setBookmarks(getBookmarks());
  }, [id]);

  if (!job) return (
    <div style={{ background: 'var(--bg-body)', minHeight: '100vh' }}>
      <UserNav />
      <div style={{ textAlign: 'center', padding: 'clamp(3rem,10vw,6rem) 1rem', color: 'var(--text-faint)' }}>
        <Briefcase size={44} style={{ margin: '0 auto 1rem', opacity: 0.25 }} />
        <h2 style={{ fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Job not found</h2>
        <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/jobs/explore')}>
          ← Back to Jobs
        </button>
      </div>
    </div>
  );

  const isBookmarked = bookmarks.includes(job.id);

  const handleBookmark = () => {
    toggleBookmark(job.id);
    setBookmarks(getBookmarks());
    showToast(isBookmarked ? 'Removed from saved' : 'Job saved! 🔖', isBookmarked ? 'info' : 'success');
  };

  const highlights = [
    { icon: MapPin,    label: 'Location',   value: job.location },
    { icon: DollarSign,label: 'Salary',     value: job.salary || 'Not disclosed' },
    { icon: Clock,     label: 'Experience', value: job.experience || 'Not specified' },
    { icon: Briefcase, label: 'Job Type',   value: job.type || 'Full-time' },
  ];

  return (
    <div style={{ background: 'var(--bg-body)', minHeight: '100vh' }}>
      <UserNav />

      <div className="page-container">
        {/* Back */}
        <button onClick={() => navigate(-1)} style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
          fontSize: '0.875rem', fontWeight: '600', marginBottom: '1.375rem', transition: 'color 0.2s',
          fontFamily: 'inherit',
        }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          <ArrowLeft size={15} /> Back to Jobs
        </button>

        {/* Header card */}
        <div className="glass-card animate-fade-in" style={{ padding: 'clamp(1.25rem,4vw,2rem)', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
              {job.logoData ? (
                <img src={job.logoData} alt={job.company} className="company-logo-lg" />
              ) : (
                <div className="company-logo-lg company-logo-placeholder" style={{ fontSize: '1.3rem' }}>
                  <Briefcase size={24} />
                </div>
              )}
              <div style={{ minWidth: 0 }}>
                <h1 style={{ fontSize: 'clamp(1.2rem,4vw,1.5rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.2rem' }}>{job.title}</h1>
                <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>{job.company}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <span className="badge badge-blue">{job.type || 'Full-time'}</span>
                  {job.skills?.map(s => <span key={s} className="tag">{s}</span>)}
                </div>
              </div>
            </div>
            <button onClick={handleBookmark} style={{
              background: isBookmarked ? 'rgba(245,158,11,0.1)' : 'var(--primary-lightest)',
              border: `1px solid ${isBookmarked ? 'rgba(245,158,11,0.3)' : 'var(--primary-lighter)'}`,
              borderRadius: 'var(--radius-md)', padding: '0.55rem 1rem', cursor: 'pointer',
              color: isBookmarked ? '#f59e0b' : 'var(--primary)',
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              fontWeight: '600', fontSize: '0.825rem', whiteSpace: 'nowrap', flexShrink: 0,
              fontFamily: 'inherit', transition: 'all 0.2s',
            }}>
              {isBookmarked ? <><BookmarkCheck size={15} /> Saved</> : <><Bookmark size={15} /> Save</>}
            </button>
          </div>
        </div>

        {/* Highlights */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.875rem', marginBottom: '1.25rem' }}
          className="highlights-grid">
          {highlights.map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass-card" style={{ padding: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                background: 'var(--primary-lighter)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={18} style={{ color: 'var(--primary)' }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: '0.68rem', color: 'var(--text-faint)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</p>
                <p style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Description + Apply sidebar */}
        <div className="job-detail-layout">
          {/* Description */}
          <div className="glass-card animate-fade-in" style={{ padding: 'clamp(1.25rem,4vw,2rem)' }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '1.1rem' }}>Job Description</h2>
            <p style={{ color: 'var(--text-body)', lineHeight: 1.8, fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>{job.description}</p>

            {job.skills && job.skills.length > 0 && (
              <>
                <div className="divider" />
                <h3 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-heading)', marginBottom: '0.75rem' }}>Required Skills</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {job.skills.map(s => (
                    <span key={s} style={{
                      display: 'flex', alignItems: 'center', gap: '0.3rem',
                      padding: '0.35rem 0.8rem', borderRadius: '0.5rem',
                      background: 'var(--primary-lightest)', color: 'var(--primary)',
                      border: '1px solid var(--primary-lighter)', fontSize: '0.8rem', fontWeight: '600',
                    }}>
                      <CheckCircle size={12} /> {s}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Apply sidebar */}
          <div>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', marginBottom: '0.4rem', fontSize: '0.95rem' }}>Ready to apply?</h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1.1rem', lineHeight: 1.55 }}>
                Submit your application and stand out from the crowd.
              </p>
              <button className="btn-primary" style={{ width: '100%', marginBottom: '0.625rem', fontSize: '0.9rem' }}
                onClick={() => navigate(`/jobs/${job.id}/apply`)}>
                Apply Now
              </button>
              <button className="btn-secondary" style={{ width: '100%', fontSize: '0.85rem' }}
                onClick={() => navigate('/jobs/explore')}>
                Back to Listings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive override for highlights grid */}
      <style>{`
        @media (min-width: 768px) {
          .highlights-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>

      <Footer />
      <WhatsAppFab />
    </div>
  );
}
