import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Briefcase, ChevronRight, Star, Users, TrendingUp,
  Search, ArrowRight, Zap, Shield, Globe, Menu, X, MessageSquare,
  Target, Handshake, Award,
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import WhatsAppFab from '../components/WhatsAppFab';
import Footer from '../components/Footer';
import ParallaxCoins from '../components/ParallaxCoins';
import QueryModal from '../components/QueryModal';
import coinImg from '../assets/coin.png';
import { getJobs } from '../utils/firestore';

export default function LandingPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [queryOpen, setQueryOpen] = useState(false);
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    getJobs().then(jobs => setFeaturedJobs(jobs.slice(0, 3))).catch(() => {});
  }, []);

  const stats = [
    { icon: Briefcase, label: 'Jobs', value: '500+' },
    { icon: Users, label: 'Candidates', value: '12K+' },
    { icon: TrendingUp, label: 'Placed', value: '3.2K+' },
    { icon: Star, label: 'Companies', value: '120+' },
  ];

  const features = [
    { icon: Zap, title: 'Instant Matching', desc: 'Get matched with relevant jobs based on your skills and experience.' },
    { icon: Shield, title: 'Verified Companies', desc: 'All companies are verified to ensure genuine opportunities.' },
    { icon: Globe, title: 'Remote & On-site', desc: 'Find jobs from anywhere—remote, hybrid, or on-site across India.' },
    { icon: Star, title: 'Top Employers', desc: 'Connect with leading tech companies and innovative startups.' },
  ];

  const categories = [
    { label: 'Work From Home', count: '150+', emoji: '🏠' },
    { label: 'Data Entry / Back Office', count: '90+', emoji: '📋' },
    { label: 'Customer Support / BPO', count: '110+', emoji: '🎧' },
    { label: 'IT / Software Jobs', count: '200+', emoji: '💻' },
    { label: 'Sales & Marketing', count: '85+', emoji: '📈' },
    { label: 'Full-Time Jobs', count: '300+', emoji: '💼' },
    { label: 'Part-Time Jobs', count: '75+', emoji: '⏰' },
    { label: 'Fresher Jobs', count: '120+', emoji: '🎓' },
  ];

  const serviceHighlights = [
    { icon: Target, title: 'Our Mission', desc: 'Bridge the gap between talented individuals and trusted companies by providing genuine and verified job openings.' },
    { icon: Handshake, title: 'Our Approach', desc: 'We focus on building long-term relationships and delivering real career growth opportunities for every candidate.' },
    { icon: Award, title: 'Our Promise', desc: 'Helping job seekers find the right opportunities while assisting companies in hiring the best talent efficiently.' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)' }}>
      {/* ── Nav ─────────────────────────────────────────────── */}
      <nav className="nav-glass" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '64px' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', cursor: 'pointer', flexShrink: 0 }} onClick={() => navigate('/')}>
              <img src={coinImg} alt="OJA" style={{
                width: '36px', height: '36px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0,
              }} />
              <span style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-heading)', whiteSpace: 'nowrap', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                Open Job Access
              </span>
            </div>

            {/* Desktop nav links */}
            <div className="landing-nav-links" style={{ display: 'none', alignItems: 'center', gap: '0.25rem' }}>
              {[
                { label: 'Home', path: '/' },
                { label: 'Jobs', path: '/jobs/explore' },
                { label: 'Services', href: '#services' },
                { label: 'About', href: '#services' },
              ].map(link => (
                <button key={link.label}
                  onClick={() => link.href ? document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }) : navigate(link.path)}
                  style={{
                    padding: '0.5rem 0.875rem', borderRadius: '0.6rem', border: 'none', cursor: 'pointer',
                    background: 'transparent', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.9rem',
                    transition: 'all 0.2s', fontFamily: 'inherit',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.background = 'var(--primary-lightest)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <ThemeToggle />
              <button className="btn-primary landing-get-started" style={{ display: 'none', padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}
                onClick={() => navigate('/jobs/explore')}>
                Get Started <ChevronRight size={14} />
              </button>
              <button className="landing-hamburger" onClick={() => setMenuOpen(o => !o)} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', padding: '0.375rem', borderRadius: '0.5rem',
              }}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile drawer */}
          {menuOpen && (
            <div className="mobile-nav-drawer">
              {[
                { label: 'Home', path: '/' },
                { label: 'Jobs', path: '/jobs/explore' },
                { label: 'Services', href: '#services' },
                { label: 'About', href: '#services' },
              ].map(link => (
                <button key={link.label}
                  onClick={() => {
                    if (link.href) document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    else navigate(link.path);
                    setMenuOpen(false);
                  }}
                  style={{
                    padding: '0.625rem 0.875rem', borderRadius: '0.6rem', border: 'none', cursor: 'pointer',
                    background: 'transparent', color: 'var(--text-body)', fontWeight: '500', fontSize: '0.95rem',
                    textAlign: 'left', fontFamily: 'inherit', transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-lightest)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {link.label}
                </button>
              ))}
              <button className="btn-primary" onClick={() => { navigate('/jobs/explore'); setMenuOpen(false); }}
                style={{ marginTop: '0.5rem' }}>
                Get Started <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>

        <style>{`
          @media (min-width: 768px) {
            .landing-nav-links { display: flex !important; }
            .landing-get-started { display: inline-flex !important; }
            .landing-hamburger { display: none !important; }
          }
        `}</style>
      </nav>

      {/* ═══════════════════════════════════════════════════════
          1) HERO SECTION
          ═══════════════════════════════════════════════════════ */}
      <section style={{
        background: 'var(--bg-hero)',
        padding: 'clamp(3.5rem,10vw,7rem) 1rem clamp(2.5rem,8vw,5rem)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* 3D floating coins behind hero */}
        <ParallaxCoins />

        <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="animate-fade-in">
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.375rem 1rem', borderRadius: '9999px',
              background: 'var(--bg-badge)', border: '1px solid var(--primary-lighter)',
              marginBottom: '1.75rem',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', display: 'inline-block', animation: 'float 2s ease-in-out infinite' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '0.06em' }}>
                INDIA'S PREMIER JOB PORTAL • SINCE 2022
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.25rem, 7vw, 4rem)', fontWeight: '900',
              lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.03em',
              color: 'var(--text-heading)',
            }}>
              Find Your Next{' '}
              <span className="gradient-text">Dream Job</span>
            </h1>
            <p style={{
              fontSize: 'clamp(1rem, 3vw, 1.15rem)', color: 'var(--text-muted)',
              marginBottom: '2rem', maxWidth: '520px', margin: '0 auto 2rem',
              fontWeight: '400', lineHeight: 1.7,
            }}>
              Connect with top companies, explore curated opportunities, and take
              the next step in your career journey.
            </p>

            {/* Search bar */}
            <div style={{ display: 'flex', gap: '0.5rem', maxWidth: '540px', margin: '0 auto 2.5rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={18} style={{
                  position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--text-faint)', pointerEvents: 'none',
                }} />
                <input className="form-input" placeholder="Search jobs, companies…"
                  onKeyDown={e => e.key === 'Enter' && navigate('/jobs/explore')}
                  style={{ paddingLeft: '2.75rem', paddingRight: '1rem', fontSize: '0.95rem', height: '48px' }} />
              </div>
              <button className="btn-primary" onClick={() => navigate('/jobs/explore')}
                style={{ height: '48px', padding: '0 1.5rem', flexShrink: 0 }}>
                <Search size={16} /> Search
              </button>
            </div>

            {/* Quick CTA */}
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
              <button className="btn-primary btn-full-mobile"
                style={{ fontSize: '0.9rem', padding: '0.7rem 1.75rem' }}
                onClick={() => navigate('/jobs/explore')}>
                Apply Now <ArrowRight size={15} />
              </button>
              <button className="btn-secondary btn-full-mobile"
                style={{ fontSize: '0.9rem', padding: '0.7rem 1.75rem' }}
                onClick={() => setQueryOpen(true)}>
                <MessageSquare size={15} /> Send Query
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid animate-fade-in" style={{ maxWidth: '640px', margin: '0 auto' }}>
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="stat-card" style={{ textAlign: 'center', padding: '1.1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.4rem' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    background: 'var(--primary-lighter)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={18} style={{ color: 'var(--primary)' }} />
                  </div>
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-heading)' }}>{value}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2) OUR SERVICES — Trust-building right after hero
          ═══════════════════════════════════════════════════════ */}
      <section id="services" style={{ padding: 'clamp(3rem,6vw,5rem) 1rem', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Section header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.3rem 0.875rem', borderRadius: '9999px',
              background: 'var(--bg-badge)', border: '1px solid var(--primary-lighter)',
              marginBottom: '1rem',
            }}>
              <span style={{ fontSize: '0.68rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '0.06em' }}>ABOUT US</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.5rem,4.5vw,2rem)', fontWeight: '900', color: 'var(--text-heading)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
              Our <span className="gradient-text">Services</span>
            </h2>
            <p style={{
              maxWidth: '680px', margin: '0 auto', fontSize: 'clamp(0.875rem,2.5vw,1rem)',
              color: 'var(--text-muted)', lineHeight: 1.8,
            }}>
              We started our journey in <strong style={{ color: 'var(--text-heading)' }}>2022</strong> with a vision to simplify hiring and job searching.
              Since then, we have successfully connected candidates with both domestic and international job opportunities.
            </p>
          </div>

          {/* Full description card */}
          <div className="glass-card animate-fade-in" style={{
            padding: 'clamp(1.5rem,4vw,2.5rem)',
            marginBottom: '2rem',
            borderLeft: '4px solid var(--primary)',
          }}>
            <p style={{ fontSize: 'clamp(0.875rem,2.5vw,0.95rem)', color: 'var(--text-body)', lineHeight: 1.9 }}>
              Our goal is to <strong style={{ color: 'var(--text-heading)' }}>bridge the gap between talented individuals and trusted companies</strong> by
              providing genuine and verified job openings. We focus on building long-term relationships and delivering real
              career growth opportunities.
            </p>
            <p style={{ fontSize: 'clamp(0.875rem,2.5vw,0.95rem)', color: 'var(--text-body)', lineHeight: 1.9, marginTop: '1rem' }}>
              At <strong style={{ color: 'var(--primary)' }}>Open Job Access</strong>, we are committed to helping job seekers find the right
              opportunities while assisting companies in hiring the best talent efficiently.
            </p>
          </div>

          {/* Service highlights */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem',
          }} className="services-highlight-grid">
            {serviceHighlights.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="glass-card animate-fade-in" style={{
                padding: '1.75rem', display: 'flex', gap: '1.1rem', alignItems: 'flex-start',
                animationDelay: `${i * 0.1}s`,
              }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0,
                  background: 'var(--primary-lighter)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={24} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', marginBottom: '0.4rem', fontSize: '1.05rem' }}>{title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>


        </div>

        <style>{`
          @media (min-width: 768px) {
            .services-highlight-grid { grid-template-columns: repeat(3, 1fr) !important; }
          }
        `}</style>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3) FEATURED JOBS
          ═══════════════════════════════════════════════════════ */}
      {featuredJobs.length > 0 && (
        <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem', background: 'var(--bg-section-alt)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.3rem 0.875rem', borderRadius: '9999px',
                background: 'var(--bg-badge)', border: '1px solid var(--primary-lighter)',
                marginBottom: '1rem',
              }}>
                <span style={{ fontSize: '0.68rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '0.06em' }}>OPPORTUNITIES</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.4rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
                Featured <span className="gradient-text">Jobs</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Latest opportunities waiting for you
              </p>
            </div>
            <div className="jobs-grid">
              {featuredJobs.map(job => (
                <div key={job.id} className="job-card" style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/jobs/${job.id}`)}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    {job.logoData ? (
                      <img src={job.logoData} alt={job.company} className="company-logo" />
                    ) : (
                      <div className="company-logo company-logo-placeholder">
                        <Briefcase size={20} />
                      </div>
                    )}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.95rem', marginBottom: '0.15rem' }}>{job.title}</h3>
                      <p style={{ fontSize: '0.825rem', color: 'var(--primary)', fontWeight: '600' }}>{job.company}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    {job.location && <span className="badge badge-blue">📍 {job.location}</span>}
                    {job.salary && <span className="badge badge-green">💰 {job.salary}</span>}
                    <span className="badge badge-blue">{job.type || 'Full-time'}</span>
                  </div>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <button className="btn-primary" onClick={() => navigate('/jobs/explore')} style={{ padding: '0.75rem 2rem' }}>
                View All Jobs <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          4) CATEGORIES
          ═══════════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Find jobs in your field of expertise
            </p>
          </div>
          <div className="category-grid">
            {categories.map(cat => (
              <div key={cat.label} className="glass-card" style={{
                padding: '1.25rem 1rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s',
              }}
                onClick={() => navigate('/jobs/explore')}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.625rem' }}>{cat.emoji}</div>
                <div style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.825rem', marginBottom: '0.2rem' }}>{cat.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{cat.count} jobs</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5) WHY CHOOSE US
          ═══════════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem', background: 'var(--bg-section-alt)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
              Why <span className="gradient-text">Open Job Access</span>?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Built to accelerate your career
            </p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card" style={{ padding: '1.75rem' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0,
                  background: 'var(--primary-lighter)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.1rem',
                }}>
                  <Icon size={22} style={{ color: 'var(--primary)' }} />
                </div>
                <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', marginBottom: '0.5rem', fontSize: '0.95rem' }}>{title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6) CTA BANNER
          ═══════════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)',
            borderRadius: '1.5rem', padding: 'clamp(2rem,5vw,3.5rem)', textAlign: 'center',
            boxShadow: 'var(--shadow-primary)', position: 'relative', overflow: 'hidden',
          }}>
            {/* Decorative dot pattern */}
            <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-40px', left: '-20px', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

            <h2 style={{ fontSize: 'clamp(1.3rem,4vw,1.75rem)', fontWeight: '800', color: 'white', marginBottom: '0.875rem', position: 'relative' }}>
              Ready to find your dream job?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.75rem', fontSize: '0.95rem', position: 'relative' }}>
              Join thousands of professionals who found their next opportunity through Open Job Access.
            </p>
            <button className="btn-secondary" onClick={() => navigate('/jobs/explore')}
              style={{ borderColor: 'white', color: 'white', fontSize: '0.95rem', padding: '0.75rem 2rem', position: 'relative' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'white'; }}>
              Browse All Jobs <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7) FOOTER
          ═══════════════════════════════════════════════════════ */}
      <Footer />

      <WhatsAppFab />
      {queryOpen && <QueryModal onClose={() => setQueryOpen(false)} />}
    </div>
  );
}
