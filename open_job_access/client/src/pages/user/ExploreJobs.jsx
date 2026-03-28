import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase, DollarSign, Bookmark, BookmarkCheck, X } from 'lucide-react';
import UserNav from '../../components/UserNav';
import WhatsAppFab from '../../components/WhatsAppFab';
import Footer from '../../components/Footer';
import { getJobs, getBookmarks, toggleBookmark } from '../../utils/firestore';
import { useToast } from '../../context/ToastContext';

function JobCard({ job, bookmarks, onBookmark }) {
  const navigate = useNavigate();
  const isBookmarked = bookmarks.includes(job.id);

  return (
    <div className="job-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Bookmark */}
      <button onClick={e => { e.stopPropagation(); onBookmark(job.id); }} style={{
        position: 'absolute', top: '1rem', right: '1rem',
        background: 'none', border: 'none', cursor: 'pointer',
        color: isBookmarked ? '#f59e0b' : 'var(--text-faint)', transition: 'color 0.2s',
        padding: '0.2rem',
      }}>
        {isBookmarked ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
      </button>

      {/* Header with logo */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.875rem' }}>
        {job.logoData ? (
          <img src={job.logoData} alt={job.company} className="company-logo" />
        ) : (
          <div className="company-logo company-logo-placeholder">
            <Briefcase size={20} />
          </div>
        )}
        <div style={{ minWidth: 0, flex: 1, paddingRight: '1.5rem' }}>
          <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.95rem', marginBottom: '0.15rem' }}>{job.title}</h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--primary)', fontWeight: '600' }}>{job.company}</p>
        </div>
      </div>

      {/* Meta */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <MapPin size={12} /> {job.location}
        </span>
        {job.salary && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <DollarSign size={12} /> {job.salary}
          </span>
        )}
        {job.experience && (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <Briefcase size={12} /> {job.experience}
          </span>
        )}
      </div>

      {/* Description */}
      <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '0.875rem', lineHeight: 1.6, flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {job.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
        <span className="badge badge-blue">{job.type || 'Full-time'}</span>
        {job.skills?.slice(0, 2).map(s => <span key={s} className="tag">{s}</span>)}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <button className="btn-secondary" style={{ flex: 1, padding: '0.525rem', fontSize: '0.825rem' }}
          onClick={() => navigate(`/jobs/${job.id}`)}>View Details</button>
        <button className="btn-primary" style={{ flex: 1, padding: '0.525rem', fontSize: '0.825rem' }}
          onClick={() => navigate(`/jobs/${job.id}/apply`)}>Apply Now</button>
      </div>
    </div>
  );
}

export default function ExploreJobs() {
  const [jobs, setJobs]         = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const { showToast }           = useToast();
  const [filters, setFilters]   = useState({ title: '', location: '', experience: '', type: '' });

  useEffect(() => {
    getJobs().then(j => { setJobs(j); setFiltered(j); }).catch(() => {});
    setBookmarks(getBookmarks());
  }, []);

  useEffect(() => {
    let res = [...jobs];
    if (filters.title)      res = res.filter(j => j.title.toLowerCase().includes(filters.title.toLowerCase()) || j.company.toLowerCase().includes(filters.title.toLowerCase()));
    if (filters.location)   res = res.filter(j => j.location.toLowerCase().includes(filters.location.toLowerCase()));
    if (filters.experience) res = res.filter(j => j.experience?.toLowerCase().includes(filters.experience.toLowerCase()));
    if (filters.type)       res = res.filter(j => j.type === filters.type);
    setFiltered(res);
  }, [filters, jobs]);

  const handleBookmark = id => {
    const added = toggleBookmark(id);
    setBookmarks(getBookmarks());
    showToast(added ? 'Job saved! 🔖' : 'Removed from saved', added ? 'success' : 'info');
  };

  const clearFilters = () => setFilters({ title: '', location: '', experience: '', type: '' });
  const hasFilters   = Object.values(filters).some(Boolean);

  return (
    <div style={{ background: 'var(--bg-body)', minHeight: '100vh' }}>
      <UserNav />

      {/* Page header */}
      <div style={{
        background: 'var(--bg-hero-alt)', borderBottom: '1px solid var(--border)',
        padding: 'clamp(1.5rem,4vw,2.5rem) 1rem',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.25rem' }}>
            Explore Jobs
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {filtered.length} opportunities waiting for you
          </p>
        </div>
      </div>

      <div className="page-container">
        {/* Filter bar */}
        <div className="glass-card" style={{ padding: '1.1rem', marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Row 1: search + location */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: '2 1 200px' }}>
                <Search size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" placeholder="Search title or company…"
                  value={filters.title} onChange={e => setFilters(f => ({ ...f, title: e.target.value }))}
                  style={{ paddingLeft: '2.5rem' }} />
              </div>
              <div style={{ position: 'relative', flex: '1 1 150px' }}>
                <MapPin size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)', pointerEvents: 'none' }} />
                <input className="form-input" placeholder="Location…"
                  value={filters.location} onChange={e => setFilters(f => ({ ...f, location: e.target.value }))}
                  style={{ paddingLeft: '2.5rem' }} />
              </div>
            </div>
            {/* Row 2: experience + type + clear */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <input className="form-input" placeholder="Experience (e.g. 2+)…"
                style={{ flex: '1 1 150px' }}
                value={filters.experience} onChange={e => setFilters(f => ({ ...f, experience: e.target.value }))} />
              <select className="form-input" style={{ flex: '1 1 150px' }}
                value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
                <option value="">All Types</option>
                {['Full-time','Part-time','Contract','Remote','Internship'].map(t => <option key={t}>{t}</option>)}
              </select>
              {hasFilters && (
                <button onClick={clearFilters} className="btn-danger" style={{ padding: '0.6rem 1rem', whiteSpace: 'nowrap' }}>
                  <X size={13} /> Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Jobs grid */}
        {filtered.length > 0 ? (
          <div className="jobs-grid">
            {filtered.map(j => (
              <JobCard key={j.id} job={j} bookmarks={bookmarks} onBookmark={handleBookmark} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: 'clamp(3rem,8vw,5rem) 1rem', color: 'var(--text-faint)' }}>
            <Search size={44} style={{ margin: '0 auto 1.25rem', opacity: 0.25 }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>No jobs found</h3>
            <p style={{ fontSize: '0.875rem' }}>Try adjusting your filters or search terms</p>
            {hasFilters && (
              <button className="btn-primary" style={{ marginTop: '1.25rem' }} onClick={clearFilters}>Clear Filters</button>
            )}
          </div>
        )}
      </div>

      <Footer />
      <WhatsAppFab />
    </div>
  );
}
