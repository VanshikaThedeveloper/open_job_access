import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Zap, Shield, Globe, Star, Target, Handshake, Award } from 'lucide-react';
import UserNav from '../../components/UserNav';
import WhatsAppFab from '../../components/WhatsAppFab';
import Footer from '../../components/Footer';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    { icon: Zap,    title: 'Instant Matching',   desc: 'Get matched with relevant jobs based on your skills and experience.' },
    { icon: Shield, title: 'Verified Companies', desc: 'All companies are verified to ensure genuine opportunities.' },
    { icon: Globe,  title: 'Remote & On-site',   desc: 'Find jobs from anywhere—remote, hybrid, or on-site across India.' },
    { icon: Star,   title: 'Top Employers',      desc: 'Connect with leading tech companies and innovative startups.' },
  ];

  const categories = [
    { label: 'Work From Home',          count: '150+ jobs', emoji: '🏠' },
    { label: 'Data Entry / Back Office', count: '90+ jobs',  emoji: '📋' },
    { label: 'Customer Support / BPO',   count: '110+ jobs', emoji: '🎧' },
    { label: 'IT / Software Jobs',       count: '200+ jobs', emoji: '💻' },
    { label: 'Sales & Marketing',        count: '85+ jobs',  emoji: '📈' },
    { label: 'Full-Time Jobs',           count: '300+ jobs', emoji: '💼' },
    { label: 'Part-Time Jobs',           count: '75+ jobs',  emoji: '⏰' },
    { label: 'Fresher Jobs',             count: '120+ jobs', emoji: '🎓' },
  ];

  const serviceHighlights = [
    { icon: Target, title: 'Our Mission', desc: 'Bridge the gap between talented individuals and trusted companies by providing genuine and verified job openings.' },
    { icon: Handshake, title: 'Our Approach', desc: 'We focus on building long-term relationships and delivering real career growth opportunities for every candidate.' },
    { icon: Award, title: 'Our Promise', desc: 'Helping job seekers find the right opportunities while assisting companies in hiring the best talent efficiently.' },
  ];

  return (
    <div style={{ background: 'var(--bg-body)', minHeight: '100vh' }}>
      <UserNav />

      {/* Hero */}
      <section style={{
        background: 'var(--bg-hero)', position: 'relative', overflow: 'hidden',
        padding: 'clamp(3rem,8vw,6rem) 1rem',
      }}>
        <div style={{
          position: 'absolute', top: '10%', right: '5%',
          width: 'clamp(150px,30vw,400px)', height: 'clamp(150px,30vw,400px)',
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.05), transparent)',
          filter: 'blur(80px)', pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="animate-fade-in">
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.35rem 0.9rem', borderRadius: '9999px',
              background: 'var(--bg-badge)', border: '1px solid var(--primary-lighter)',
              marginBottom: '1.75rem',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', display: 'inline-block', animation: 'float 2s ease-in-out infinite' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '0.06em' }}>YOUR CAREER STARTS HERE</span>
            </div>

            <h1 style={{ fontSize: 'clamp(2rem,6vw,4rem)', fontWeight: '900', lineHeight: 1.1, marginBottom: '1.25rem', letterSpacing: '-0.03em', color: 'var(--text-heading)' }}>
              Where <span className="gradient-text">Creativity</span> Meets{' '}
              <span className="gradient-text">Technology</span>
            </h1>
            <p style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)', color: 'var(--text-muted)', marginBottom: '2.25rem', maxWidth: '560px', margin: '0 auto 2.25rem', lineHeight: 1.7 }}>
              Discover thousands of curated tech jobs from India's top companies. Your next big opportunity is just one click away.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary btn-full-mobile"
                style={{ fontSize: '0.95rem', padding: '0.8rem 2rem' }}
                onClick={() => navigate('/jobs/explore')}>
                Apply Now <ArrowRight size={15} />
              </button>
              <button className="btn-secondary btn-full-mobile"
                style={{ fontSize: '0.95rem', padding: '0.8rem 2rem' }}
                onClick={() => navigate('/jobs/explore')}>
                <Search size={15} /> Explore Jobs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.3rem 0.875rem', borderRadius: '9999px',
              background: 'var(--bg-badge)', border: '1px solid var(--primary-lighter)',
              marginBottom: '1rem',
            }}>
              <span style={{ fontSize: '0.68rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '0.06em' }}>ABOUT US</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.4rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '1rem' }}>
              Our <span className="gradient-text">Services</span>
            </h2>
            <p style={{ maxWidth: '680px', margin: '0 auto', fontSize: 'clamp(0.875rem,2.5vw,1rem)', color: 'var(--text-muted)', lineHeight: 1.8 }}>
              We started our journey in <strong style={{ color: 'var(--text-heading)' }}>2022</strong> with a vision to simplify hiring and job searching.
              Since then, we have successfully connected candidates with both domestic and international job opportunities.
            </p>
          </div>

          <div className="glass-card animate-fade-in" style={{ padding: 'clamp(1.5rem,4vw,2.5rem)', marginBottom: '2rem', borderLeft: '4px solid var(--primary)' }}>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.9 }}>
              Our goal is to <strong style={{ color: 'var(--text-heading)' }}>bridge the gap between talented individuals and trusted companies</strong> by providing genuine and verified job openings.
              We focus on building long-term relationships and delivering real career growth opportunities.
            </p>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.9, marginTop: '1rem' }}>
              At <strong style={{ color: 'var(--primary)' }}>Open Job Access</strong>, we are committed to helping job seekers find the right opportunities while assisting companies in hiring the best talent efficiently.
            </p>
          </div>

          <div className="services-highlight-grid-home" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
            {serviceHighlights.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="glass-card animate-fade-in" style={{ padding: '1.75rem', display: 'flex', gap: '1.1rem', alignItems: 'flex-start', animationDelay: `${i * 0.1}s` }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0, background: 'var(--primary-lighter)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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
            .services-highlight-grid-home { grid-template-columns: repeat(3, 1fr) !important; }
          }
        `}</style>
      </section>

      {/* Categories */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Find jobs in your field of expertise</p>
          </div>
          <div className="category-grid">
            {categories.map(cat => (
              <div key={cat.label} className="glass-card" style={{ padding: '1.25rem 1rem', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s' }}
                onClick={() => navigate('/jobs/explore')}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.625rem' }}>{cat.emoji}</div>
                <div style={{ fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.825rem', marginBottom: '0.2rem' }}>{cat.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{cat.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem', background: 'var(--bg-section-alt)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,4vw,1.75rem)', fontWeight: '800', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
              Why <span className="gradient-text">Open Job Access</span>?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Built to accelerate your career</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card" style={{ padding: '1.75rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0, background: 'var(--primary-lighter)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.1rem' }}>
                  <Icon size={22} style={{ color: 'var(--primary)' }} />
                </div>
                <h3 style={{ fontWeight: '700', color: 'var(--text-heading)', marginBottom: '0.5rem', fontSize: '0.95rem' }}>{title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: 'clamp(3rem,6vw,5rem) 1rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)',
            borderRadius: '1.5rem', padding: 'clamp(2rem,5vw,3.5rem)', textAlign: 'center',
            boxShadow: 'var(--shadow-primary)', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
            <h2 style={{ fontSize: 'clamp(1.3rem,4vw,1.75rem)', fontWeight: '800', color: 'white', marginBottom: '0.875rem', position: 'relative' }}>
              Ready to find your dream job?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '1.75rem', fontSize: '0.9rem', position: 'relative' }}>
              Join thousands of professionals who found their next opportunity through Open Job Access.
            </p>
            <button className="btn-secondary" onClick={() => navigate('/jobs/explore')}
              style={{ borderColor: 'white', color: 'white', fontSize: '0.95rem', padding: '0.8rem 2rem', position: 'relative' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'white'; }}>
              Browse All Jobs <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFab />
    </div>
  );
}
