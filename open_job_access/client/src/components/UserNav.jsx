import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Home, ChevronRight, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import coinImg from '../assets/coin.png';

export default function UserNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { path: '/',            label: 'Home',        icon: Home   },
    { path: '/jobs/explore', label: 'Explore Jobs', icon: Search },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nav-glass" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          minHeight: '60px',
        }}>
          {/* Logo */}
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', cursor: 'pointer', flexShrink: 0 }}
            onClick={() => navigate('/')}
          >
            <img src={coinImg} alt="OJA" style={{
              width: '34px', height: '34px', borderRadius: '9px', objectFit: 'cover', flexShrink: 0,
            }} />
            <span style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-heading)', whiteSpace: 'nowrap', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
              Open Job Access
            </span>
          </div>

          {/* Desktop nav links */}
          <div className="usernav-links">
            {links.map(({ path, label, icon: Icon }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.5rem 0.875rem', borderRadius: '0.6rem',
                  border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  background: isActive(path) ? 'var(--primary-lighter)' : 'transparent',
                  color: isActive(path) ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: isActive(path) ? '600' : '500', fontSize: '0.875rem', transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (!isActive(path)) { e.currentTarget.style.background = 'var(--primary-lightest)'; e.currentTarget.style.color = 'var(--primary)'; }}}
                onMouseLeave={e => { if (!isActive(path)) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>

          {/* Right side: CTA + Theme + Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ThemeToggle />
            <button className="btn-primary usernav-cta-btn" onClick={() => navigate('/jobs/explore')}
              style={{ display: 'none', padding: '0.45rem 1rem', fontSize: '0.85rem' }}>
              Find Jobs <ChevronRight size={14} />
            </button>
            {/* Hamburger (mobile) */}
            <button className="usernav-hamburger" onClick={() => setMenuOpen(o => !o)} style={{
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
            {links.map(({ path, label, icon: Icon }) => (
              <button key={path} onClick={() => { navigate(path); setMenuOpen(false); }} style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.625rem 0.875rem', borderRadius: '0.6rem', border: 'none', cursor: 'pointer',
                background: isActive(path) ? 'var(--primary-lighter)' : 'transparent',
                color: isActive(path) ? 'var(--primary)' : 'var(--text-body)',
                fontWeight: isActive(path) ? '600' : '500', fontSize: '0.95rem',
                textAlign: 'left', fontFamily: 'inherit', width: '100%', transition: 'all 0.2s',
              }}>
                <Icon size={16} /> {label}
              </button>
            ))}
            <button className="btn-primary" onClick={() => { navigate('/jobs/explore'); setMenuOpen(false); }}
              style={{ marginTop: '0.5rem', width: '100%' }}>
              Find Jobs <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Scoped responsive styles */}
      <style>{`
        .usernav-links {
          display: none;
          align-items: center;
          gap: 0.25rem;
        }
        .usernav-hamburger { display: flex; }

        @media (min-width: 768px) {
          .usernav-links { display: flex !important; }
          .usernav-cta-btn { display: inline-flex !important; }
          .usernav-hamburger { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
